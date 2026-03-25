# K3P Construction Website
## Setup & Editing Guide

---

## File Structure

```
k3p-construction/
├── index.html          — Homepage
├── about.html          — About K3P
├── services.html       — Services overview + detail
├── projects.html       — Project portfolio grid
├── project-detail.html — Single project template (duplicate for each project)
├── contact.html        — Contact + quote form
├── thank-you.html      — Post-form submission page
│
├── css/
│   └── styles.css      — All styles (CSS variables at the top for easy editing)
│
├── js/
│   ├── main.js         — Nav, scroll reveal, filters, form feedback
│   └── components.js   — Shared header + footer (edit contact info here)
│
└── assets/             — Drop all images and logo here
    ├── logo.png            ← YOUR LOGO (replace this)
    ├── hero-home.jpg
    ├── hero-about.jpg
    ├── hero-services.jpg
    ├── hero-projects.jpg
    ├── hero-contact.jpg
    ├── about-home.jpg
    ├── about-story.jpg
    ├── about-why.jpg
    ├── service-kitchen.jpg
    ├── service-bathroom.jpg
    ├── service-basement.jpg
    ├── service-interior.jpg
    ├── service-flooring.jpg
    ├── service-painting.jpg
    ├── service-contracting.jpg
    ├── service-custom.jpg
    ├── project-1.jpg through project-9.jpg
    ├── project-detail-hero.jpg
    ├── gallery-1.jpg through gallery-5.jpg
    └── favicon.ico         ← optional
```

---

## Quick Edit Guide

### 🎨 Change Colors
Open `css/styles.css` — the top section `:root { ... }` contains all color variables.
Key ones to note:
- `--color-gold: #C9A84C` — primary accent color
- `--color-bg: #141414` — main background
- `--color-white: #F5F2EC` — text color

### 🖼 Replace the Logo
1. Drop your logo file into `/assets/logo.png`
2. It will automatically appear in the header and footer
3. If you use a different filename or format, update the `src` attribute in `js/components.js`

### 📞 Update Contact Details
Open `js/components.js` — search for `EDIT CONTACT DETAILS` comment.
Update phone, email, service area in both the footer and the contact page (`contact.html`).

### 🖼 Add Real Images
Drop your images into the `/assets/` folder using the exact filenames above.
If you want different filenames, update the `src` attributes in the HTML files.
**Placeholder blocks will automatically be replaced** when real images are detected.

### 📝 Edit Page Content
- Homepage sections: `index.html` — each section is commented
- About text: `about.html`
- Service descriptions: `services.html`
- Project cards: `projects.html` and `project-detail.html`
- Contact/form: `contact.html`

### 📋 Connect the Contact Form
In `contact.html`, find the `<form>` tag and:
- **Formspree**: Set `action="https://formspree.io/f/YOUR_FORM_ID"`
- **Netlify Forms**: Add `data-netlify="true"` to the form tag
- **Custom backend**: Set `action` to your endpoint URL
Remove the `e.preventDefault()` line in `js/main.js` (inside the contact form handler) once connected.

### ➕ Add More Projects
1. Duplicate `project-detail.html` → rename (e.g. `project-bathroom-westmount.html`)
2. Edit the content, hero image, gallery images, and sidebar facts
3. In `projects.html`, update the card's `href` to point to the new file

---

## Fonts Used
- **Playfair Display** — headings (Google Fonts)
- **DM Sans** — body text (Google Fonts)
Both are loaded via Google Fonts CDN in each HTML file's `<head>`.

## Browser Support
Works in all modern browsers (Chrome, Firefox, Safari, Edge).
Scroll reveal animations gracefully fall back on older browsers.

---

## Notes
- The site is fully static HTML/CSS/JS — no build tools needed
- Open any `.html` file directly in a browser to preview (no server required)
- For the form to actually send messages, connect it to a backend service (see above)
