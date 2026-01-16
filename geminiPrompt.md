# Prompt: Build a Premium Therapist Website from Local Files

## 1. The Goal

Your mission is to build a complete, visually compelling, and performant static website for an individual therapist. The site must be ready for deployment on GitHub Pages. You will work within this local project folder.

## 2. Core Inputs (Use These Local Files)

You **must** use the files already present in this repository:

*   **Content Source:** `primarySource_formatted.md`
    *   This is the **single source of truth** for all website copy and the information architecture. Parse it to build the pages and sections.
*   **Image Assets:** The `public/` directory.
    *   Use the images within this directory throughout the site. Integrate them creatively as hero images, section backgrounds, cards, and subtle accents.
    *   Do not use external stock imagery. The provided assets are sufficient.

## 3. Technical & Design Requirements

### Stack & Deployment
*   **Framework:** **Astro + Tailwind CSS** is strongly preferred for its performance and simple static-site generation.
    *   *Alternative:* Vite + Vanilla JS + Tailwind CSS is acceptable.
    *   Avoid frameworks that complicate static exports for GitHub Pages (like Next.js unless you are an expert in its static export functionality).
*   **Hosting:** The final output must be a static site ready for **GitHub Pages**.
*   **Base Path:** Correctly configure the base path (e.g., `astro.config.mjs` `base` property) to ensure assets and links work correctly when deployed to a subdirectory like `https://<username>.github.io/<repo-name>/`.
*   **Deployment Automation:** Create a `.github/workflows/deploy.yml` file to automate deployment to the `gh-pages` branch upon pushes to `main`.

### Design & User Experience
*   **Aesthetic:** The design must feel **premium, modern, and professional**. It should evoke a sense of calm and trust. This is not a generic template.
*   **Layout:** Use an editorial-style layout with strong typography and generous spacing.
*   **Responsiveness:** Implement a **mobile-first** design that looks excellent on all screen sizes.
*   **Interactivity:**
    *   Use subtle, tasteful motion (e.g., CSS transitions on hover/focus). Avoid heavy JavaScript animations.
    *   Implement a sticky top navigation bar on desktop and a drawer-based navigation for mobile.
*   **Accessibility:** Ensure the site is accessible (semantic HTML, high-contrast colors, keyboard navigation, `prefers-reduced-motion` media query).

## 4. Content Architecture (Derived from `primarySource_formatted.md`)

Use the markdown file to create the following pages and sections:

#### a. Home Page
*   **Hero:** A powerful opening statement about the practice (experiential, collaborative, relational).
*   **Feature Section:** A designed component for the "Two Promises".
*   **Services Overview:** A grid or set of cards for Individual Therapy, Intensives, Groups, etc.
*   **Call-to-Action (CTA):** A prominent section for the free 15-minute consultation.
*   **Location:** A simple block with the Sandy Springs address.

#### b. About Page
*   **Introduction:** "Who Am I" and "My Journey".
*   **Expertise:** "Areas of Focus" presented in a structured grid.
*   **Methodology:** "My Approach" and a list of experiential modalities.
*   **Timeline:** Creatively display the professional journey (e.g., a simple timeline or stepper component).

#### c. Services Page
*   Create distinct sections with details for:
    *   Individual Therapy (duration, frequency)
    *   Intensives (duration, structure)
    *   Groups
    *   Experiential Consultation
    *   Training
    *   Retreats/Workshops

#### d. FAQ / Fees Page
*   **FAQs:** A list of questions and answers.
*   **Fees Table:** A styled, responsive table for fees (should adapt to cards on mobile).
*   **Policy Notes:** Sections for the private-pay policy, insurance/superbills, and payment methods.

#### e. Contact Page
*   **Contact Form (UI only):** A static UI for a contact form. The action can be a `mailto:` link or a placeholder.
*   **Primary CTA:** A prominent "Request a Free 15-Minute Consultation" button.
*   **Location:** Address and an optional "Open in Maps" link. Avoid a heavy map embed.

## 5. Required Deliverables

When you are finished, the repository must be in a "shippable" state, containing:

1.  **Full Source Code:** The complete, runnable project.
2.  **`README.md`:** A detailed README including:
    *   The stack you chose and a brief justification.
    *   Instructions for `npm install`, `npm run dev`, and `npm run build`.
    *   An explanation of the GitHub Pages deployment process.
3.  **GitHub Actions Workflow:** A working `.github/workflows/deploy.yml` file.
4.  **SEO Essentials:**
    *   Sensible `<title>` and `<meta name="description">` tags for each page.
    *   Open Graph tags (`og:title`, `og:description`, `og:image`).
    *   A favicon (create a simple one from an image in `public/`).

## 6. Your Step-by-Step Plan

Follow this plan explicitly:

1.  **Analyze:** Inspect `primarySource_formatted.md` and the `public/` directory to understand the content and available assets.
2.  **Setup:** Initialize the project with your chosen framework (Astro or Vite).
3.  **Build Pages:** Create the site structure and pages based on the content architecture.
4.  **Apply Design:** Implement the visual design: layout, typography, components, and color scheme.
5.  **Integrate Assets:** Place images and configure the GitHub Pages base path.
6.  **Add CI/CD:** Write the `deploy.yml` workflow.
7.  **Finalize:** Add the `README.md` and SEO tags.
8.  **Verify:** Double-check everything against the quality checklist below.

## 7. Quality Checklist (Must Pass)

*   [ ] **No Errors:** `npm install && npm run dev` works perfectly. `npm run build` produces a valid static build.
*   [ ] **No Broken Assets:** All links work and all images load correctly on the deployed site.
*   [ ] **Responsive:** The layout is polished on both mobile and desktop. The fees table is readable on a phone.
*   [ ] **Performant:** The site loads quickly (optimized images, minimal JS).
*   [ ] **Aesthetic:** The design is consistent, professional, and reflects the "calm, grounded" theme.

Now, begin implementation.
