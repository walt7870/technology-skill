package controller

import (
	"context"
	"testing"

	platformv1beta1 "example.com/apprelease-operator/api/v1beta1"
	appsv1 "k8s.io/api/apps/v1"
	autoscalingv2 "k8s.io/api/autoscaling/v2"
	corev1 "k8s.io/api/core/v1"
	policyv1 "k8s.io/api/policy/v1"
	metav1 "k8s.io/apimachinery/pkg/apis/meta/v1"
	"k8s.io/apimachinery/pkg/runtime"
	"k8s.io/apimachinery/pkg/types"
	ctrl "sigs.k8s.io/controller-runtime"
	"sigs.k8s.io/controller-runtime/pkg/client/fake"
)

func TestReconcileIsIdempotent(t *testing.T) {
	scheme := runtime.NewScheme()
	for _, add := range []func(*runtime.Scheme) error{platformv1beta1.AddToScheme, appsv1.AddToScheme, corev1.AddToScheme, policyv1.AddToScheme, autoscalingv2.AddToScheme} {
		if err := add(scheme); err != nil {
			t.Fatal(err)
		}
	}
	replicas := int32(2)
	app := &platformv1beta1.AppRelease{ObjectMeta: metav1.ObjectMeta{Name: "demo", Namespace: "default", UID: types.UID("app-1"), Generation: 3}, Spec: platformv1beta1.AppReleaseSpec{Image: "nginx:1.29.0-alpine", Port: 80, Replicas: &replicas, Host: "demo.local"}}
	c := fake.NewClientBuilder().WithScheme(scheme).WithStatusSubresource(&platformv1beta1.AppRelease{}).WithObjects(app).Build()
	r := &AppReleaseReconciler{Client: c}
	req := ctrl.Request{NamespacedName: types.NamespacedName{Name: "demo", Namespace: "default"}}

	for i := 0; i < 2; i++ {
		if _, err := r.Reconcile(context.Background(), req); err != nil {
			t.Fatalf("reconcile %d: %v", i+1, err)
		}
	}

	var deployments appsv1.DeploymentList
	var services corev1.ServiceList
	var pdbs policyv1.PodDisruptionBudgetList
	var hpas autoscalingv2.HorizontalPodAutoscalerList
	ctx := context.Background()
	if err := c.List(ctx, &deployments); err != nil {
		t.Fatal(err)
	}
	if err := c.List(ctx, &services); err != nil {
		t.Fatal(err)
	}
	if err := c.List(ctx, &pdbs); err != nil {
		t.Fatal(err)
	}
	if err := c.List(ctx, &hpas); err != nil {
		t.Fatal(err)
	}
	if len(deployments.Items) != 1 || len(services.Items) != 1 || len(pdbs.Items) != 1 || len(hpas.Items) != 1 {
		t.Fatalf("expected one of each child, got deployment=%d service=%d pdb=%d hpa=%d", len(deployments.Items), len(services.Items), len(pdbs.Items), len(hpas.Items))
	}
	var current platformv1beta1.AppRelease
	if err := c.Get(ctx, req.NamespacedName, &current); err != nil {
		t.Fatal(err)
	}
	if current.Status.ObservedGeneration != 3 {
		t.Fatalf("observedGeneration=%d, want 3", current.Status.ObservedGeneration)
	}
	if len(current.Status.Conditions) != 1 || current.Status.Conditions[0].Status != metav1.ConditionTrue {
		t.Fatalf("unexpected conditions: %#v", current.Status.Conditions)
	}
}
