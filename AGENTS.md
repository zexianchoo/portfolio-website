## Product harness

- Use OpenSpec for product builds and behavior changes. Start at this Git root, preserve its existing instructions and OpenSpec layout, and use one active change for the requested outcome.
- Define the verification plan before implementation. Name the user journey, entry point, test data, and expected outcome. Turn any architecture boundary that matters to this repo into a test or lint rule.
- Keep [the feature map](docs/feature-map.md) current for the journeys you change. Give each journey a way to run and observe it.
- Run the repo's checks and exercise the changed behavior against a running app with local or test data. Web and iOS UI require an interaction, visual review, and accessibility evidence.
- Require a passing product-harness report before calling the change verified or archiving it. Record blocked checks and their specific dependencies.
- Treat publishing, deployment, real account changes, and production tests as actions that require task authorization.
