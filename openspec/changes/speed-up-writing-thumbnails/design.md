## Context
The list is curated. Five icons are already cache hits but four posts have no image in the markup.

## Decisions
Use a 3 by 3 WebP sheet with 2x tiles and explicit positions per post so reordering does not swap images. Vite fingerprints the import. A low-priority homepage preload starts the single fetch without waiting for scroll. Fixed-size, decorative CSS backgrounds leave readable links even if images fail.

## Trade-offs
Changing a tile invalidates the small sheet. Regenerate it from the portfolio root with `node scripts/writing-thumbnails.mjs /path/to/hugo/content/posts` and update positions if changing the grid. Normal builds use the checked-in sheet and do not need a Hugo checkout.
