# Design Decisions — Persona Digital Responsive Website (Task 1)

## 1. Page Architecture & Navigation
- Built four separate pages (`index.html`, `about.html`, `services.html`, and `contact.html`) sharing a consistent header and footer.
- Used a sticky Flexbox header so the brand mark stays aligned on the left while navigation links stay grouped on the right.
- Added a mobile hamburger menu (`#menuToggle`) toggled via JavaScript (`js/main.js`) with `aria-expanded` and `aria-controls` attributes for accessibility.

## 2. Layout System & Breakpoints
- Used **CSS Grid** (`grid-3` and `grid-2`) for card sections so columns align evenly across rows without manual height calculations.
- Used **Flexbox** for single-row/single-axis alignment in the navbar, footer, and call-to-action banner.
- Set breakpoints at `900px` (3-column grids step down to 2 columns) and `680px` (mobile navigation drawer activates and multi-column grids stack into 1 column).

## 3. Color Palette & Typography
- Defined CSS custom properties (`:root`) for consistent colors, spacing, and border radius across all four pages.
- Used a dark slate surface palette (`#0f172a` background, `#1e293b` cards) paired with high-contrast text (`#f8fafc` primary, `#cbd5e1` secondary) and sky-blue accents (`#38bdf8`) for primary actions and active navigation states.
- Used a system UI font stack with `clamp()` fluid type sizing for fast loading and clean scaling across viewports.

## 4. Form Validation & Feedback
- Intercepted form submission on `contact.html` (`#contactForm`) using `event.preventDefault()` and validated full name length, email format, and minimum message length before showing a confirmation status message.