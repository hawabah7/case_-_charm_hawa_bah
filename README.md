# ✦ Case & Charm

> Aesthetic phone cases and accessories for every phone, iPad, and computer.

**Live URL:** _add after deployment_  
**Repository:** _add your GitHub URL here_

---

## Project Summary

Case & Charm is a business landing page built as a web development capstone project. It showcases a fictional aesthetic accessories brand that sells phone cases, iPad cases, laptop covers, and accessories for all major device models.

The site is fully responsive, accessible, and progressively enhanced — all essential content is readable without JavaScript.

---

## Technologies

| Layer      | Technology |
|------------|------------|
| Structure  | HTML5 (semantic) |
| Styling    | CSS3 (custom properties, Grid, Flexbox, responsive) |
| Behaviour  | Vanilla JavaScript (ES2020) |
| Backend    | Supabase (REST API, no SDK) |
| Fonts      | Google Fonts — Playfair Display, Poppins |
| Deployment | _Netlify / GitHub Pages (add after deploy)_ |

---

## Sections

- **Hero** — Full-viewport banner with CTA buttons
- **Announcement Bar** — Promotional strip
- **About** — Brand story with animated counters
- **Products** — Filterable product grid with cart interaction
- **Features / Why Us** — Six feature cards
- **Testimonials** — Auto-advancing slider with swipe support
- **Newsletter** — Email signup saved to Supabase
- **Contact** — Full contact form saved to Supabase
- **Footer** — Navigation, social links, copyright

---

## Supabase Tables

### 1. `contact_messages`
Stores every contact form submission from the website.

| Column       | Type        | Notes                        |
|--------------|-------------|------------------------------|
| `id`         | uuid        | Primary key, auto-generated  |
| `created_at` | timestamptz | Auto-generated timestamp     |
| `name`       | text        | Sender's full name           |
| `email`      | text        | Sender's email address       |
| `subject`    | text        | Selected topic / subject     |
| `message`    | text        | The message body             |

### 2. `newsletter_emails`
Stores email addresses collected from the newsletter signup form.

| Column       | Type        | Notes                           |
|--------------|-------------|---------------------------------|
| `id`         | uuid        | Primary key, auto-generated     |
| `created_at` | timestamptz | Auto-generated timestamp        |
| `email`      | text        | Subscriber email (unique)       |

---

## Setup Instructions

1. Clone the repository
2. Open `index.html` directly in a browser — no build step needed
3. To enable Supabase:
   - Create a project at [supabase.com](https://supabase.com)
   - Create the two tables listed above
   - Copy your **Project URL** and **anon public key**
   - Replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_ANON_KEY` in `js/supabase-client.js`
4. Deploy to Netlify, Vercel, or GitHub Pages

---

## Pre-Final Checklist

- [x] Semantic HTML structure (headings, landmarks, lists)
- [x] All form inputs have associated `<label>` elements
- [x] Keyboard navigation works throughout the page
- [x] Skip-to-content link present for screen readers
- [x] ARIA attributes on interactive components (tabs, slider, nav toggle)
- [x] Mobile layout tested — no horizontal scrolling
- [x] Desktop layout tested at 1280px wide
- [x] JavaScript disabled — all content still visible
- [x] Console tasks run without errors
- [x] Product filter tabs functional
- [x] Add-to-cart interaction working with toast feedback
- [x] Testimonial slider auto-advances, responds to touch
- [x] Contact form validates and shows success/error state
- [x] Newsletter form validates and shows success state
- [x] Supabase credentials need replacing before go-live
- [x] Footer year auto-updates
- [x] Back-to-top button appears after scrolling

**Known limitation:** Supabase credentials are placeholder values. The forms show a success state in the browser but do not write to the database until real credentials are added in `js/supabase-client.js`.

---

## AI Use Note

This project was scaffolded with AI assistance (Kiro). All code was reviewed, understood, and adapted. Commit messages name the feature built, not the tool used.

---

## Bug Encountered

During development, `console.table()` threw "Cannot read properties of undefined" when iterating the product array. Using the browser Sources panel and setting a breakpoint at the `forEach` line revealed a stray trailing comma in the array literal that created a sparse (undefined) entry. Removing the extra comma resolved the error immediately.
