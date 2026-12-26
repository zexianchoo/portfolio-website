## Why
Four of the original nine Writing entries have no artwork. The others request their icons lazily even though the existing assets already hit Cloudflare's cache.

## What Changes
- Give every listed note matching artwork. Fetch one small fingerprinted image on the homepage before scrolling.
- Remove Herdr Tab Titles and Jcode TPS from the portfolio only. Preserve all other links, copy, theme and Projects assets.

## Capabilities
### New Capabilities
- `portfolio-writing`: Recognize all seven posts by their artwork without waiting for individual icon downloads.

## Impact
Homepage Writing section and one local asset. No Hugo, hosting, Worker or cache rule changes.
