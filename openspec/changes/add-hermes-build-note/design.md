## Homepage

Use the existing build-note row and put Hermes first. Keep the shared row label readable in both site themes. The row introduces the project in one first-person sentence. The companion article will carry the figures. This keeps the homepage in its existing rhythm and gives the figures room on the article page.

## Release and rollback

1. Review the portfolio copy and companion article together. Open the canonical article URL anonymously, confirm it returns 200 with the expected article, and check the figures on desktop and mobile.
2. After release approval, merge the portfolio change. The repository's main-branch workflow publishes the SHA and latest GHCR tags for amd64 and arm64. The portfolio's Argo application manages the Kubernetes manifests and the deployment currently references the latest image. Record the running image digest before rollout. Use the established deployment workflow to pick up the approved image and confirm the running digest and public homepage. A successful image push alone does not replace an existing pod.
3. Open the public Writing section and follow Hermes to the article. For rollback, revert the homepage change through the same build and rollout path. If an immediate image rollback is needed, restore the previously recorded good digest through the approved GitOps path so reconciliation preserves it. Verify the public homepage after either rollback.
