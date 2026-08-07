.PHONY: fmt test install run sample clean

fmt:
	gofmt -w $$(find . -name '*.go')

test:
	go test ./...

install:
	kubectl apply -f config/crd/appreleases.yaml

run:
	go run .

sample:
	kubectl apply -f config/samples/demo.yaml

clean:
	-kubectl delete -f config/samples/demo.yaml
	-kubectl delete -f config/crd/appreleases.yaml
