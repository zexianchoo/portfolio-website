# Feature map

| User journey | Entry point | Implementation | Fixture and verification |
|---|---|---|---|
| Read a recent build note | Homepage, Writing section | `src/features/home/RightPanel.tsx` | Build the portfolio and open `/#writing` at desktop and narrow widths. Verify Hermes is first and the two removed entries are absent. Tab through the seven links and press Enter on Homelab Part 2. Use a fixture at the canonical article URL until the article is public. |
| Recognize every build note by its artwork | Homepage, Writing section | `src/features/home/RightPanel.tsx`, `src/assets/writing-thumbnails.webp`, `scripts/writing-thumbnails.mjs` | On a cold `/`, check for one fingerprinted thumbnail request before scrolling. Compare all seven icons against their posts at desktop and phone widths. Block the sheet and confirm the links still work without shifting. |
| Open Hermes from Projects | Homepage Projects and `/projects` | `content/projects/hermes/index.md` and `src/components/ProjectLink.tsx` | Check the Telegram and Seafile summary, then follow the Hermes card from each listing at desktop and narrow widths. Verify the artwork loads, the link opens the public build note directly, and `/projects/hermes` redirects. |
| Read an app build note from Projects | Homepage Projects and `/projects` | Project collection and `src/components/ProjectLink.tsx` | Open TodoChoo and AOC Media Control from both lists and check that their square icons match Writing. |
| Browse project artwork | Homepage Projects and `/projects` | `src/components/ProjectThumbnail.tsx` | Check that the two listings use 16:9 previews at desktop and phone widths and that both app icons fit in full. |
