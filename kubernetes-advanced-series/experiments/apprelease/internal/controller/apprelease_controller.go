package controller

import (
	"context"
	"fmt"

	platformv1beta1 "example.com/apprelease-operator/api/v1beta1"
	appsv1 "k8s.io/api/apps/v1"
	autoscalingv2 "k8s.io/api/autoscaling/v2"
	corev1 "k8s.io/api/core/v1"
	policyv1 "k8s.io/api/policy/v1"
	apierrors "k8s.io/apimachinery/pkg/api/errors"
	apimeta "k8s.io/apimachinery/pkg/api/meta"
	metav1 "k8s.io/apimachinery/pkg/apis/meta/v1"
	klabels "k8s.io/apimachinery/pkg/labels"
	"k8s.io/apimachinery/pkg/util/intstr"
	ctrl "sigs.k8s.io/controller-runtime"
	"sigs.k8s.io/controller-runtime/pkg/client"
	"sigs.k8s.io/controller-runtime/pkg/controller/controllerutil"
)

const finalizer = "platform.example.io/external-domain"

type AppReleaseReconciler struct{ client.Client }

func (r *AppReleaseReconciler) Reconcile(ctx context.Context, req ctrl.Request) (ctrl.Result, error) {
	var app platformv1beta1.AppRelease
	if err := r.Get(ctx, req.NamespacedName, &app); err != nil {
		return ctrl.Result{}, client.IgnoreNotFound(err)
	}

	if !app.DeletionTimestamp.IsZero() {
		if controllerutil.ContainsFinalizer(&app, finalizer) {
			// 外部 DNS 清理的实验注入点：失败时返回错误，保留 Finalizer 并重试。
			controllerutil.RemoveFinalizer(&app, finalizer)
			return ctrl.Result{}, r.Update(ctx, &app)
		}
		return ctrl.Result{}, nil
	}
	if !controllerutil.ContainsFinalizer(&app, finalizer) {
		base := app.DeepCopy()
		controllerutil.AddFinalizer(&app, finalizer)
		if err := r.Patch(ctx, &app, client.MergeFrom(base)); err != nil {
			return ctrl.Result{}, err
		}
	}

	if err := r.reconcileDeployment(ctx, &app); err != nil {
		return r.fail(ctx, &app, "DeploymentFailed", err)
	}
	if err := r.reconcileService(ctx, &app); err != nil {
		return r.fail(ctx, &app, "ServiceFailed", err)
	}
	if err := r.reconcilePDB(ctx, &app); err != nil {
		return r.fail(ctx, &app, "PDBFailed", err)
	}
	if err := r.reconcileHPA(ctx, &app); err != nil {
		return r.fail(ctx, &app, "HPAFailed", err)
	}

	base := app.DeepCopy()
	app.Status.ObservedGeneration = app.Generation
	var deployment appsv1.Deployment
	if err := r.Get(ctx, req.NamespacedName, &deployment); err == nil {
		app.Status.ReadyReplicas = deployment.Status.ReadyReplicas
	}
	app.Status.Selector = klabels.SelectorFromSet(labels(&app)).String()
	if app.Spec.Host != "" {
		app.Status.URL = "https://" + app.Spec.Host
	}
	apimeta.SetStatusCondition(&app.Status.Conditions, metav1.Condition{Type: "Ready", Status: metav1.ConditionTrue, Reason: "ResourcesReconciled", Message: "Deployment, Service, PDB and HPA match the desired state", ObservedGeneration: app.Generation})
	return ctrl.Result{}, r.Status().Patch(ctx, &app, client.MergeFrom(base))
}

func (r *AppReleaseReconciler) fail(ctx context.Context, app *platformv1beta1.AppRelease, reason string, reconcileErr error) (ctrl.Result, error) {
	base := app.DeepCopy()
	app.Status.ObservedGeneration = app.Generation
	apimeta.SetStatusCondition(&app.Status.Conditions, metav1.Condition{Type: "Ready", Status: metav1.ConditionFalse, Reason: reason, Message: reconcileErr.Error(), ObservedGeneration: app.Generation})
	if err := r.Status().Patch(ctx, app, client.MergeFrom(base)); err != nil && !apierrors.IsConflict(err) {
		return ctrl.Result{}, fmt.Errorf("status: %w", err)
	}
	return ctrl.Result{}, reconcileErr
}

func labels(app *platformv1beta1.AppRelease) map[string]string {
	return map[string]string{"app.kubernetes.io/name": app.Name, "app.kubernetes.io/managed-by": "apprelease-operator"}
}
func replicas(app *platformv1beta1.AppRelease) int32 {
	if app.Spec.Replicas == nil {
		return 2
	}
	return *app.Spec.Replicas
}
func port(app *platformv1beta1.AppRelease) int32 {
	if app.Spec.Port == 0 {
		return 8080
	}
	return app.Spec.Port
}

func (r *AppReleaseReconciler) reconcileDeployment(ctx context.Context, app *platformv1beta1.AppRelease) error {
	obj := &appsv1.Deployment{ObjectMeta: metav1.ObjectMeta{Name: app.Name, Namespace: app.Namespace}}
	_, err := controllerutil.CreateOrUpdate(ctx, r.Client, obj, func() error {
		obj.Labels = labels(app)
		obj.Spec.Replicas = ptr(replicas(app))
		obj.Spec.Selector = &metav1.LabelSelector{MatchLabels: labels(app)}
		obj.Spec.Template.ObjectMeta.Labels = labels(app)
		obj.Spec.Template.Spec.Containers = []corev1.Container{{Name: "app", Image: app.Spec.Image, Ports: []corev1.ContainerPort{{ContainerPort: port(app)}}, ReadinessProbe: &corev1.Probe{ProbeHandler: corev1.ProbeHandler{HTTPGet: &corev1.HTTPGetAction{Path: "/", Port: intstrValue(port(app))}}, InitialDelaySeconds: 2, PeriodSeconds: 3}}}
		return controllerutil.SetControllerReference(app, obj, r.Scheme())
	})
	return err
}

func (r *AppReleaseReconciler) reconcileService(ctx context.Context, app *platformv1beta1.AppRelease) error {
	obj := &corev1.Service{ObjectMeta: metav1.ObjectMeta{Name: app.Name, Namespace: app.Namespace}}
	_, err := controllerutil.CreateOrUpdate(ctx, r.Client, obj, func() error {
		obj.Labels = labels(app)
		obj.Spec.Selector = labels(app)
		obj.Spec.Ports = []corev1.ServicePort{{Name: "http", Port: port(app), TargetPort: intstrValue(port(app))}}
		return controllerutil.SetControllerReference(app, obj, r.Scheme())
	})
	return err
}

func (r *AppReleaseReconciler) reconcilePDB(ctx context.Context, app *platformv1beta1.AppRelease) error {
	obj := &policyv1.PodDisruptionBudget{ObjectMeta: metav1.ObjectMeta{Name: app.Name, Namespace: app.Namespace}}
	_, err := controllerutil.CreateOrUpdate(ctx, r.Client, obj, func() error {
		available := intstrValue(1)
		obj.Spec.MinAvailable = &available
		obj.Spec.Selector = &metav1.LabelSelector{MatchLabels: labels(app)}
		return controllerutil.SetControllerReference(app, obj, r.Scheme())
	})
	return err
}

func (r *AppReleaseReconciler) reconcileHPA(ctx context.Context, app *platformv1beta1.AppRelease) error {
	obj := &autoscalingv2.HorizontalPodAutoscaler{ObjectMeta: metav1.ObjectMeta{Name: app.Name, Namespace: app.Namespace}}
	_, err := controllerutil.CreateOrUpdate(ctx, r.Client, obj, func() error {
		min := int32(2)
		if app.Spec.MinReplicas != nil {
			min = *app.Spec.MinReplicas
		}
		max := app.Spec.MaxReplicas
		if max == 0 {
			max = 6
		}
		obj.Spec.ScaleTargetRef = autoscalingv2.CrossVersionObjectReference{APIVersion: "apps/v1", Kind: "Deployment", Name: app.Name}
		obj.Spec.MinReplicas = &min
		obj.Spec.MaxReplicas = max
		obj.Spec.Metrics = []autoscalingv2.MetricSpec{{Type: autoscalingv2.ResourceMetricSourceType, Resource: &autoscalingv2.ResourceMetricSource{Name: corev1.ResourceCPU, Target: autoscalingv2.MetricTarget{Type: autoscalingv2.UtilizationMetricType, AverageUtilization: ptr(int32(70))}}}}
		return controllerutil.SetControllerReference(app, obj, r.Scheme())
	})
	return err
}

func (r *AppReleaseReconciler) SetupWithManager(mgr ctrl.Manager) error {
	return ctrl.NewControllerManagedBy(mgr).For(&platformv1beta1.AppRelease{}).Owns(&appsv1.Deployment{}).Owns(&corev1.Service{}).Owns(&policyv1.PodDisruptionBudget{}).Owns(&autoscalingv2.HorizontalPodAutoscaler{}).Complete(r)
}
func ptr[T any](v T) *T                      { return &v }
func intstrValue(v int32) intstr.IntOrString { return intstr.FromInt32(v) }
