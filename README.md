# Computer Science Interactive Practice Studio (Lessons 5 & 6)

Interactive practice website covering both **Class II Computer Science Worksheets** on **Lesson 5: MS Word 2021** and **Lesson 6: Draw with Paint** (20 Marks each).

## Flat File Structure (Zero Subdirectories)
- `index.html` — Header, student info strip, Worksheet 1 & 2 tabs, and printable sheet frame
- `style.css` — Kid-friendly, tablet-accessible styling + `@media print` rules
- `script.js` — All questions from both worksheets, instant auto-grading, keyword-assisted self/parent scoring, star counter, and Parent Answer Key toggle
- `vercel.json` — Clean URL configuration for Vercel
- `README.md` — GitHub-to-Vercel deployment steps

## Deploy via GitHub to Vercel
1. Unzip the archive—all 5 files are in the root directory with no folders.
2. Create a new GitHub repository and upload or `git push` all 5 files directly to the root.
3. Import the repository into [Vercel](https://vercel.com), leave **Framework Preset** as **Other** and **Root Directory** as `./`, and click **Deploy**.
