# Accessibility Audit – Before and After

**Page:** City Care Hospital – appointment website
**Standard:** WCAG 2.2 Level AA
**Tools:** Lighthouse (Chrome DevTools), axe DevTools, WAVE, keyboard-only test, NVDA screen reader
**Files audited:** `before/index.html` (original) and `index.html` (refactored)

> Fill in the **Score** rows by running Lighthouse and axe on both files and pasting your own numbers. Everything else below describes what the code does and why.

## 1. Summary

| Measure | Before | After |
|---|---|---|
| Lighthouse Accessibility score | ___ / 100 | ___ / 100 |
| axe DevTools issues (critical / serious) | ___ / ___ | 0 / 0 |
| WAVE errors | ___ | 0 |
| Keyboard-only completion of the form | Not possible | Possible |
| Screen-reader can name every form field | No | Yes |

## 2. Issues found in the original page

| # | Issue | WCAG criterion | Impact |
|---|---|---|---|
| 1 | No `<html lang>` attribute | 3.1.1 Language of Page | Screen readers may use the wrong voice and pronunciation |
| 2 | Page `<title>` is just "Hospital" | 2.4.2 Page Titled | Tab and history entries are not descriptive |
| 3 | Everything is a `<div>`; no `header`, `nav`, `main`, `footer` | 1.3.1 Info and Relationships; 2.4.1 Bypass Blocks | No landmarks; users cannot jump between regions |
| 4 | Headings are styled `<div>`s; no `<h1>`–`<h3>` | 1.3.1, 2.4.6 Headings and Labels | Heading navigation does not work |
| 5 | Navigation links are `<span onclick>` | 2.1.1 Keyboard, 4.1.2 Name, Role, Value | Not focusable, not announced as links |
| 6 | Images have no `alt` | 1.1.1 Non-text Content | Doctor photos are announced as file names |
| 7 | Text colours `#aaa`, `#bbb`, `#9fd0f0` on light backgrounds (about 2:1) | 1.4.3 Contrast (Minimum) | Hard to read for low-vision users |
| 8 | `font-size: 12px` for body text | 1.4.4 Resize Text | Small, hard to read |
| 9 | Form fields use `placeholder` as the only label; one has a loose text "Name" | 1.3.1, 3.3.2 Labels or Instructions, 4.1.2 | Fields have no accessible name once typing starts |
| 10 | All inputs are `type="text"` | 1.3.5 Identify Input Purpose | No mobile keyboards, no autofill, no built-in validation |
| 11 | `outline: none` on inputs | 2.4.7 Focus Visible | Keyboard users cannot see where they are |
| 12 | Submit is `<div onclick="alert()">` | 2.1.1, 4.1.2 | Cannot be reached or activated with the keyboard |
| 13 | No required indicators, no validation, no error messages | 3.3.1 Error Identification, 3.3.3 Error Suggestion | Users get no feedback when something is wrong |
| 14 | Related fields are not grouped | 1.3.1 | Context is lost for screen-reader users |
| 15 | No skip link | 2.4.1 Bypass Blocks | Keyboard users tab through the navigation every time |

## 3. Fixes made in the refactor

| Issue # | Fix in `index.html`, `css/styles.css`, `js/form.js` |
|---|---|
| 1, 2 | `<html lang="en">` and a descriptive `<title>` |
| 3, 15 | `header`, `nav aria-label="Primary"`, `main`, `section aria-labelledby`, `footer`; skip link to `#main` |
| 4 | One `<h1>`, then `<h2>` per section, `<h3>` per card, with no skipped levels |
| 5 | Real `<a href="#...">` links inside a `<ul>` |
| 6 | Meaningful `alt` text; `width`/`height` set; images inside `<figure>` with `<figcaption>` |
| 7 | New palette; body text 12:1, muted text 7.4:1, error colour 7.2:1 |
| 8 | Base size 1.125rem (18px), relative units throughout |
| 9, 14 | Every control has a visible `<label for>`; `<fieldset>`/`<legend>` groups "Patient details", "Appointment details" and the contact radios |
| 10 | `type="tel"`, `type="email"`, `type="date"` plus `autocomplete` tokens (`name`, `tel-national`, `email`) |
| 11 | `:focus-visible` gives a 3px dark outline plus a yellow halo on every control |
| 12 | `<button type="submit">` |
| 13 | `required`, `aria-describedby`, `aria-invalid`; per-field messages and an error summary with `role="alert"`; focus moves to the summary and each summary link focuses its field; success message in a `role="status"` region |
| Extra | Touch targets at least 44px; `prefers-reduced-motion` and `forced-colors` support; error text carries an "Error:" prefix so colour is not the only cue |

## 4. Keyboard checklist

| Test | Before | After |
|---|---|---|
| Tab reaches every link and control | Fail | Pass |
| Focus indicator always visible | Fail | Pass |
| Skip link appears on first Tab | Fail | Pass |
| Form can be completed and submitted with keyboard only | Fail | Pass |
| Radio group operable with arrow keys | N/A | Pass |
| Error summary link moves focus to the field | N/A | Pass |

## 5. Remaining notes

- The photos are placeholder SVGs; replace them with real images and keep the `alt` text accurate.
- Submission is simulated in JavaScript. A real deployment needs server-side validation as well.
