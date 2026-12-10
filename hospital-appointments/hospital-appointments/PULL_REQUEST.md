## Refactor hospital page to semantic, accessible HTML

### What changed
- Replaced non-semantic `<div>` structure with `header`, `nav`, `main`, `section`, `article`, `figure` and `footer`
- Added a single `<h1>` and a logical `h2`/`h3` hierarchy
- Rebuilt the appointment form with visible labels, `fieldset`/`legend`, proper input types, `autocomplete` and `required`
- Added keyboard-friendly validation: inline errors, an error summary that receives focus, and a status message on success
- Added a skip link, visible focus styles, 4.5:1+ contrast and 44px touch targets
- Added `alt` text and dimensions to images, and `lang` and a descriptive `<title>` to the page

### Why
The original page used generic `div`s, placeholder-only inputs and mouse-only controls, so keyboard and screen-reader users could not navigate it or book an appointment.

### Testing
- [ ] Lighthouse accessibility: before ___ → after ___
- [ ] axe DevTools: before ___ issues → after 0
- [ ] Keyboard-only: full form completion works
- [ ] NVDA / VoiceOver: landmarks, headings, labels and errors announced (see `docs/screen-reader-testing.md`)

See `docs/accessibility-audit.md` for the full before/after audit.
