# Screen-Reader Testing

**Tools:** NVDA 2024+ with Firefox or Chrome (Windows), or VoiceOver with Safari (macOS: Cmd+F5).
Test `before/index.html` first, then `index.html`. Record what you actually hear in the **Observed** columns.

## Test 1 – Page structure

| Step | Expected on refactored page | Observed (before) | Observed (after) |
|---|---|---|---|
| Open page | Announces "City Care Hospital – Services, Doctors and Appointments" | | |
| Press `D` (NVDA landmarks) | Cycles banner, navigation "Primary", main, content info | | |
| Press `H` repeatedly | h1 → h2 Hospital services → h3 cards → h2 Our doctors → … | | |
| Press `K` (links) | "Skip to main content", then the three nav links | | |
| Press `G` (graphics) | "Dr. A. Rao, smiling, in a white coat" | | |

## Test 2 – Appointment form

| Step | Expected announcement | Observed (before) | Observed (after) |
|---|---|---|---|
| Tab into name | "Full name, required, edit text" | | |
| Tab to phone | "Phone number, 10 digits, for example 9876543210, required, edit text" | | |
| Tab to email | "Email address, required, edit text" | | |
| Tab to department | "Department, required, combo box, Select a department" | | |
| Tab to date | "Preferred date, required, date picker" | | |
| Tab to contact | "How should we contact you?, group, Phone call, radio button, not checked, 1 of 2" | | |

## Test 3 – Errors and success

| Step | Expected | Observed (after) |
|---|---|---|
| Press "Book appointment" with the form empty | Alert reads "Please fix the following" and the list of errors; focus is on the summary | |
| Activate an error link | Focus lands on that field; announces its label and "invalid entry, Error: …" | |
| Enter "12345" in phone and leave the field | "Error: Enter a 10-digit phone number…" | |
| Submit a valid form | "Thank you. Your Cardiology appointment request for … has been received…" | |

## Findings and conclusion

Write 3–5 sentences: what was impossible or confusing in the original, and what now works. Example points: fields without labels were announced only as "edit text"; the Submit div was skipped entirely; after the fix every field announces its name, required state and hint.
