# Git and Pull Request Steps

Run these from the project root. Replace `<your-username>` and the repo name.

```bash
# 1. Create the repo (or clone the one your instructor gave you)
git init
git add before/index.html
git commit -m "chore: add original non-semantic hospital page"
git branch -M main
git remote add origin https://github.com/<your-username>/hospital-appointments.git
git push -u origin main

# 2. Create the feature branch
git checkout -b feature/semantic-accessible-refactor

# 3. Commit the work in small, meaningful steps
git add index.html images/
git commit -m "refactor: replace divs with semantic HTML5 elements and heading hierarchy"

git add css/styles.css
git commit -m "style: add accessible palette, focus styles and responsive layout"

git add index.html js/form.js
git commit -m "feat: make appointment form accessible with labels, types and validation"

git add docs/
git commit -m "docs: add before/after accessibility audit and screen-reader test"

# 4. Push the branch
git push -u origin feature/semantic-accessible-refactor
```

Then open GitHub, click **Compare & pull request**, set base `main` ← compare `feature/semantic-accessible-refactor`, and paste the text from `PULL_REQUEST.md`. Submit the PR link on the course portal.
