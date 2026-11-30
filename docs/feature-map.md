# Feature map

| User journey | Entry point | Implementation | Fixture and verification |
|---|---|---|---|
| Read a recent build note | Homepage, Writing section | `src/features/home/RightPanel.tsx` | Build the portfolio and open `/#writing` at desktop and narrow widths. Tab to Hermes and press Enter. Use a fixture at the canonical article URL until the article is public. |
| Recognize a build note by its app icon | Homepage, Writing section | `src/features/home/RightPanel.tsx` and `public/writing/` | Compare the TodoChoo and AOC Media icons with their blog covers at mobile and desktop widths. |
| Explore Hermes in Projects | Homepage, Projects section and `/projects` | `content/projects/hermes/index.md` and the project collection | Open Hermes from each listing at desktop and narrow widths. Confirm the icon loads and follow the detail link to the public build note. |
| Read an app build note from Projects | Homepage Projects and `/projects` | Project collection and `src/components/ProjectLink.tsx` | Open TodoChoo and AOC Media Control from both lists and check that their square icons match Writing. |
