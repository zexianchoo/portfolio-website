# Deploy seanchoo.dev

The [main-branch workflow](../.github/workflows/buildandpush.yml) builds the portfolio image and pushes it to `ghcr.io/zexianchoo/portfolio-website`. The [production application](https://github.com/zexianchoo/homelab-argo-public/blob/main/apps/portfolio/portfolio.yaml) manages the [Kubernetes Deployment, Service, and ingress](https://github.com/zexianchoo/homelab-argo-public/blob/main/manifests/portfolio/portfolio.yaml). The Deployment uses `:latest` with `imagePullPolicy: Always`. An existing pod keeps running its old image until it is replaced.

For a release that introduces a new blog link, publish the article first and verify its URL and assets over public HTTPS. Follow the [blog deployment runbook](https://github.com/zexianchoo/blog/blob/main/docs/deploy.md).

## Verify the release candidate

From a clean checkout, run the locked build and preview the production server.

```sh
bun install --frozen-lockfile
bun --bun run test --passWithNoTests
bun --bun run build
HOST=127.0.0.1 PORT=3000 NODE_ENV=production bun .output/server/index.mjs
```

Exercise the changed pages, links, and keyboard journey in the preview. Check desktop and narrow widths for UI changes. If the test command reports zero tests, use the build and browser results as evidence.

## Publish and check the image

Merge the reviewed release to `main`. Save the full merge commit from the PR and use the Actions run triggered by that commit. Run the commands below with locally authenticated `gh`, then inspect both image tags. `COMMIT` and `RUN_ID` refer to this release.

```bash
repo=zexianchoo/portfolio-website
image=ghcr.io/zexianchoo/portfolio-website

gh run list --repo "$repo" --workflow buildandpush.yml --branch main --commit "$COMMIT"
gh run watch "$RUN_ID" --repo "$repo" --exit-status
docker buildx imagetools inspect "${image}:sha-${COMMIT:0:7}"
docker buildx imagetools inspect "${image}:latest"
```

Both tags must resolve to the same manifest digest. Confirm `linux/amd64` and `linux/arm64` entries and record the digest. Stop if `latest` points to another release.

### Hosted Actions billing fallback

If a run fails before runner steps start, use `gh run view "$RUN_ID" --repo "$repo" --json jobs,conclusion` and inspect the run annotations in GitHub. Confirm the zero-step billing or spending-limit annotation before using the local publishing fallback. Diagnose failures after steps start from the actual job logs.

At the approved, merged commit, rerun the local checks above. Use the configured multi-platform OrbStack Buildx builder and an isolated Docker credential configuration for the release. Authenticate with the local `gh` session using standard input. Keep the session credential out of logs and files. Build with the repository Dockerfile and publish the immutable tag. Include the mutable tag only for an approved deployment. Verify both tags as above.

```bash
gh auth token | docker login ghcr.io --username "$(gh api user --jq .login)" --password-stdin
docker --context orbstack buildx build --builder "$ORBSTACK_BUILDER" \
  --platform linux/amd64,linux/arm64 \
  --tag "${image}:sha-${COMMIT:0:7}" \
  --tag "${image}:latest" \
  --push .
docker logout ghcr.io
```

## Restart the production Deployment

Use the operator’s public-cluster Kubernetes context. Confirm you found the live `portfolio/portfolio-deployment` and the `argocd/portfolio` application before writing anything. If the local kubeconfig lacks that context, use the approved Proxmox operator route to the public-cluster guest and run `/usr/local/bin/k3s kubectl` there. In the Hermes release, the operator used SSH through the trusted Proxmox entry node to the VM’s owner and ran `qm guest exec "$PUBLIC_CLUSTER_VM_ID" -- /usr/local/bin/k3s kubectl ...`. Get the VM and owner from the private Proxmox inventory.

Use `kubectl --context "$PORTFOLIO_CONTEXT"` for the following commands from the workstation. If you are already using the guest command above, pass just the arguments after the context.

```sh
kubectl --context "$PORTFOLIO_CONTEXT" -n portfolio get deploy portfolio-deployment
kubectl --context "$PORTFOLIO_CONTEXT" -n argocd get application portfolio
kubectl --context "$PORTFOLIO_CONTEXT" -n portfolio get pods -l app=portfolio \
  -o jsonpath='{range .items[*]}{.metadata.name}{" "}{.status.containerStatuses[0].imageID}{"\n"}{end}'

kubectl --context "$PORTFOLIO_CONTEXT" -n portfolio rollout restart deployment/portfolio-deployment
kubectl --context "$PORTFOLIO_CONTEXT" -n portfolio rollout status deployment/portfolio-deployment --timeout=120s
kubectl --context "$PORTFOLIO_CONTEXT" -n portfolio get pods -l app=portfolio \
  -o jsonpath='{range .items[*]}{.metadata.name}{" "}{.status.containerStatuses[0].ready}{" "}{.status.containerStatuses[0].imageID}{"\n"}{end}'
kubectl --context "$PORTFOLIO_CONTEXT" -n argocd get application portfolio
```

Record the old ready pod's image ID before the restart. Afterwards, verify the ready pod reports the new index digest or its expected platform manifest digest. Confirm Argo CD reports Synced and Healthy. Verify the changed page from [the public portfolio](https://seanchoo.dev/). Click changed outbound links from the homepage and check the intended destinations.

## Roll back

Publish a reviewed revert from `main`, check that its image is available, and restart and verify the same Deployment. For an urgent image rollback, set the previously recorded immutable digest in the public GitOps portfolio manifest and let Argo CD reconcile it. A Deployment history rollback alone can still pull the current `:latest` if the old template used that tag. Verify the ready pod's digest and public pages after recovery.

The [Hermes release PR](https://github.com/zexianchoo/portfolio-website/pull/9) and [successful image job](https://github.com/zexianchoo/portfolio-website/actions/runs/46350104358) record the first run of this process.
