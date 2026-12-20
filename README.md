# WeIntern — Full Stack Web Development Internship

Repository containing weekly assignments and deliverables completed by **Digvijay Bhapkar** during the Full Stack Web Development Internship at **WeIntern Pvt Ltd**.

---

## Week 1: Frontend Web Development (`./Week1`)
Focused on semantic HTML5, modern CSS3 (Flexbox & CSS Grid), responsive design, and vanilla JavaScript interactivity.

- **Task 1 — Personal Portfolio Website:** Four linked pages (`Home`, `About`, `Projects`, `Contact`) with responsive grids, interactive project category filtering, client-side form validation, and a persistent Dark/Light theme toggle.
- **Task 2 — Persona Business Landing Page:** Responsive single-page studio landing page featuring a sticky navbar with CTA, hero banner, 6-card services grid, featured builds (*Jaydeep Elevators*, *Soham Akhade*, *Beardo 3D Sample*), and a validated inquiry form.
- **Task 3 — Advanced CSS Layout & Motion Lab:** Three-module CSS architecture showcase featuring a Flexbox testimonial strip, an intrinsic Bento Grid (`repeat(auto-fit, minmax(...))`), and a motion lab with shimmer transitions, orbital keyframe spinner, and 3D flip card.

---

## Week 2: Full Stack Web Development (`./Week2`)
Focused on multi-page responsive web development, database-backed CRUD operations, and secure user authentication.

- **Task 1 — Responsive Company Website ([`Week2/persona-company-site`](./Week2/persona-company-site)):**
  - Multi-page responsive website (`Home`, `About`, `Services`, `Contact`) built with semantic HTML5, CSS Flexbox/Grid, and vanilla ES6+ JavaScript.
  - Includes a mobile hamburger navigation menu, validated contact form, and design decisions documentation (`docs/design-decisions.md`).
  - **Live Demo:** `https://digvijay1807.github.io/weintern/Week2/persona-company-site/`
- **Task 2 — CRUD Employee Management System ([`Week2/Employee Management System`](./Week2/Employee%20Management%20System)):**
  - Node.js, Express, and MySQL (`mysql2`) REST API with parameterized CRUD endpoints, search/sort query support, input validation, and Postman collection.
  - Vanilla JS frontend with modal create/edit flows, delete confirmation, and event delegation.
- **Task 3 — Authentication System ([`Week2/auth-system`](./Week2/auth-system)):**
  - Standalone JWT authentication module with `bcryptjs` password hashing, `authMiddleware.js`, registration/login/logout/`/me` routes, MySQL `users` schema, endpoint docs, and protected dashboard UI.

---

## Repository Structure

```text
weintern/
├── README.md
├── Week1/                                    # Week 1 Frontend Assignments (Tasks 1–3)
└── Week2/
    ├── persona-company-site/                 # Week 2 Task 1: Responsive Company Website
    ├── Employee Management System/           # Week 2 Task 2: CRUD Employee Management System
    └── auth-system/                          # Week 2 Task 3: JWT Authentication System
