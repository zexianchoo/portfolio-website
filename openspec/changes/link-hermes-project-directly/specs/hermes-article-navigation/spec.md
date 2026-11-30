## Purpose

Let visitors reach the public Hermes article in one click from either portfolio Projects listing.

## ADDED Requirements

### Requirement: Open the Hermes article from Projects

The Hermes title and thumbnail areas in both Projects listings SHALL open the canonical Hermes article directly at https://blog.seanchoo.dev/posts/hermes/.

#### Scenario: Activate the Hermes card

- **WHEN** a visitor clicks the Hermes card or focuses its link and presses Enter
- **THEN** the browser opens the public Hermes article
- **AND** the Hermes thumbnail remains visible in Projects

### Requirement: Preserve legacy project URLs

The portfolio SHALL redirect the old Hermes project URL to the canonical article.

#### Scenario: Visit a saved Hermes project URL

- **WHEN** a visitor opens `/projects/hermes`
- **THEN** the browser is redirected to https://blog.seanchoo.dev/posts/hermes/
