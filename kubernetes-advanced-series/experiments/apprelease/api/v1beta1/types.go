package v1beta1

import (
	metav1 "k8s.io/apimachinery/pkg/apis/meta/v1"
	"k8s.io/apimachinery/pkg/runtime"
	"k8s.io/apimachinery/pkg/runtime/schema"
)

var GroupVersion = schema.GroupVersion{Group: "platform.example.io", Version: "v1beta1"}

type AppReleaseSpec struct {
	Image       string `json:"image"`
	Replicas    *int32 `json:"replicas,omitempty"`
	Port        int32  `json:"port,omitempty"`
	Host        string `json:"host,omitempty"`
	MinReplicas *int32 `json:"minReplicas,omitempty"`
	MaxReplicas int32  `json:"maxReplicas,omitempty"`
}

type AppReleaseStatus struct {
	ObservedGeneration int64              `json:"observedGeneration,omitempty"`
	ReadyReplicas      int32              `json:"readyReplicas,omitempty"`
	Selector           string             `json:"selector,omitempty"`
	URL                string             `json:"url,omitempty"`
	Conditions         []metav1.Condition `json:"conditions,omitempty"`
}

// +kubebuilder:object:root=true
// +kubebuilder:subresource:status
// +kubebuilder:subresource:scale:specpath=.spec.replicas,statuspath=.status.readyReplicas,selectorpath=.status.selector
// +kubebuilder:printcolumn:name="Image",type=string,JSONPath=`.spec.image`
// +kubebuilder:printcolumn:name="Ready",type=string,JSONPath=`.status.conditions[?(@.type=="Ready")].status`
// +kubebuilder:printcolumn:name="URL",type=string,JSONPath=`.status.url`
type AppRelease struct {
	metav1.TypeMeta   `json:",inline"`
	metav1.ObjectMeta `json:"metadata,omitempty"`
	Spec              AppReleaseSpec   `json:"spec,omitempty"`
	Status            AppReleaseStatus `json:"status,omitempty"`
}

// +kubebuilder:object:root=true
type AppReleaseList struct {
	metav1.TypeMeta `json:",inline"`
	metav1.ListMeta `json:"metadata,omitempty"`
	Items           []AppRelease `json:"items"`
}

func AddToScheme(s *runtime.Scheme) error {
	s.AddKnownTypes(GroupVersion, &AppRelease{}, &AppReleaseList{})
	metav1.AddToGroupVersion(s, GroupVersion)
	return nil
}

func (in *AppRelease) DeepCopyInto(out *AppRelease) {
	*out = *in
	out.TypeMeta = in.TypeMeta
	in.ObjectMeta.DeepCopyInto(&out.ObjectMeta)
	if in.Spec.Replicas != nil {
		v := *in.Spec.Replicas
		out.Spec.Replicas = &v
	}
	if in.Spec.MinReplicas != nil {
		v := *in.Spec.MinReplicas
		out.Spec.MinReplicas = &v
	}
	if in.Status.Conditions != nil {
		out.Status.Conditions = append([]metav1.Condition(nil), in.Status.Conditions...)
	}
}
func (in *AppRelease) DeepCopy() *AppRelease {
	if in == nil {
		return nil
	}
	out := new(AppRelease)
	in.DeepCopyInto(out)
	return out
}
func (in *AppRelease) DeepCopyObject() runtime.Object { return in.DeepCopy() }
func (in *AppReleaseList) DeepCopyInto(out *AppReleaseList) {
	*out = *in
	if in.Items != nil {
		out.Items = make([]AppRelease, len(in.Items))
		for i := range in.Items {
			in.Items[i].DeepCopyInto(&out.Items[i])
		}
	}
}
func (in *AppReleaseList) DeepCopy() *AppReleaseList {
	if in == nil {
		return nil
	}
	out := new(AppReleaseList)
	in.DeepCopyInto(out)
	return out
}
func (in *AppReleaseList) DeepCopyObject() runtime.Object { return in.DeepCopy() }
