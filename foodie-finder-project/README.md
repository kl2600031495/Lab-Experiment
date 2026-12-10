# Foodie Finder — Responsive Restaurant Discovery Website

A beginner-friendly front-end lab project based on **Lab Experiment 3: Responsive Layout with Grid & Flexbox (M2)**.

## Features
- Responsive header and navigation built with CSS Flexbox.
- Six restaurant cards displayed using CSS Grid.
- Food category section.
- Search restaurants by name or food details.
- Filter restaurants by category.
- Hover effects on restaurant cards and category tiles.
- Mobile navigation menu.
- Mobile-first responsive breakpoints for phone, tablet and desktop.

## Project structure
```text
foodie-finder-project/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## How to run
1. Extract the ZIP file.
2. Open the `foodie-finder-project` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Resize the browser or use Developer Tools → Toggle device toolbar to test phone and tablet layouts.

## Where the lab requirements are implemented
1. **Header and navigation with Flexbox:** `.navbar`, `.nav-links`, `.hero-content`, `.section-heading` and `.footer-inner` in `css/style.css`.
2. **Six restaurant cards with CSS Grid:** `.restaurant-grid` uses `grid-template-columns`; each card has spacing and hover effects.
3. **Mobile-first responsive styling:** media queries at `850px` and `600px` adjust navigation, category tiles and restaurant cards. The base layout is designed to work on narrow screens first.
4. **Interactive behaviour:** `js/script.js` implements the mobile menu, category filters and search.

## Testing checklist
- [ ] Phone width (around 375px): one restaurant card per row; menu button works.
- [ ] Tablet width (around 768px): two restaurant cards per row.
- [ ] Desktop width (around 1200px): three restaurant cards per row.
- [ ] Search for “pizza”, “biryani” or a restaurant name.
- [ ] Select each category filter and then select “All places”.
- [ ] Check that the footer appears at the bottom of the page.

## GitHub Pull Request (submission)
1. Create or open your GitHub repository.
2. Add the project files and commit them to a feature branch (for example, `feature/responsive-foodie-finder`).
3. Push the branch to GitHub.
4. Open the repository on GitHub and choose **Compare & pull request**.
5. Add a title such as `Add responsive Foodie Finder website`.
6. Describe the Flexbox, Grid, responsive breakpoints and testing completed.
7. Create the pull request. Do not claim cross-device testing until you have actually tested it.

## Note
Restaurant names, ratings, delivery times and distances are sample demonstration content, not live restaurant listings. This project is a front-end prototype; it does not process real orders or payments.
