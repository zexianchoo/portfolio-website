# Feature map

| User journey | Entry point | Implementation | Fixture and verification |
|---|---|---|---|
| Read a recent build note | Homepage, Writing section | `src/features/home/RightPanel.tsx` | Build the portfolio and open `/#writing` at desktop and narrow widths. Tab through Herdr Tab Titles, Jcode TPS and Hermes. Press Enter on each and check the matching article. Use a fixture at the canonical article URL until the article is public. |
| Recognize a build note by its app icon | Homepage, Writing section | `src/features/home/RightPanel.tsx` and `public/writing/` | Compare the Herdr, Jcode, Hermes, TodoChoo and AOC Media icons with their blog covers at mobile and desktop widths. |
| Open Hermes from Projects | Homepage Projects and `/projects` | `content/projects/hermes/index.md` and `src/components/ProjectLink.tsx` | Check the Telegram and Seafile summary, then follow the Hermes card from each listing at desktop and narrow widths. Verify the artwork loads, the link opens the public build note directly, and `/projects/hermes` redirects. |
| Read an app build note from Projects | Homepage Projects and `/projects` | Project collection and `src/components/ProjectLink.tsx` | Open TodoChoo and AOC Media Control from both lists and check that their square icons match Writing. |
| Browse project artwork | Homepage Projects and `/projects` | `src/components/ProjectThumbnail.tsx` | Check that the two listings use 16:9 previews at desktop and phone widths and that both app icons fit in full. |
