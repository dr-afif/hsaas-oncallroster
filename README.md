# HSAAS On-Call Doctor Dashboard

A mobile-first Progressive Web App (PWA) for **Hospital Sultan Abdul Aziz Shah (HSAAS)** doctors and staff to view daily on-call rosters, contact on-call doctors, and browse official roster documents from anywhere.

---

## ✨ What the App Does

### 1. Daily On-Call Roster (`Home`)
- **Department Cards:** Displays each department's on-call doctors, roles, and phone numbers for the selected date.
- **Date Navigation:** Step forward or backward day-by-day, pick any date with the calendar picker, or jump straight back to **Today**.
- **Department Quick-Jump Chips:** Sticky horizontal chip bar to jump directly to any department, with active-section highlighting as you scroll.
- **Instant Search & Highlighting:** Filter across departments, doctor names, and roles in real time with matched terms highlighted.
- **One-Tap Call & WhatsApp:** Every doctor row includes direct `tel:` call and WhatsApp (`wa.me`) action buttons.
- **Share Roster Card as Image:** Export any department's on-call card as a PNG image along with formatted roster text via Web Share or download.

### 2. Contacts Directory (`Contacts`)
- **Searchable Department Directory:** Browse doctor phone numbers grouped into collapsible department sections, with real-time search.
- **Call, WhatsApp & Share:** Call or message any doctor directly, or share a formatted contact card (department, name, phone, and WhatsApp link).

### 3. Roster File Viewer (`File`)
- **Google Drive Browser:** Browse folders of original roster documents with breadcrumb navigation and local caching.
- **In-App File Preview:** Open and view roster documents inside an embedded modal viewer without leaving the app.

### 4. Mobile & PWA Experience
- **Swipe & Bottom-Nav Navigation:** Switch between **File**, **Home**, and **Contacts** using the bottom navigation bar or horizontal swipe gestures with haptic feedback.
- **Dark / Light Mode:** Theme toggle persisted across sessions.
- **Installable PWA & Offline Support:** Can be installed on mobile/desktop home screens, uses `LocalStorage` caching for fast loads, and includes an offline fallback page.

### 5. Authentication & Access Control
- **Supabase Auth & Viewer Gating:** All core pages (`index.html`, `contacts.html`, `fileviewer.html`) require authentication and verified viewer access (`check_viewer_access`).
- **Temporary UPM Access:** Supports access requests and verification for `@upm.edu.my` and `@student.upm.edu.my` users (`signup.html`, `access-denied.html`, and `user-guide.html`).

---

## 🛠 Tech Stack & Deployment

- **Frontend:** Vanilla HTML, CSS, and JavaScript (no build step required for UI assets)
- **Backend & Auth:** Supabase (`@supabase/supabase-js`)
- **Hosting:** Static hosting (Cloudflare Pages via `build.sh` / `wrangler.jsonc`, or any HTTPS web server such as Nginx, Apache, or IIS)

### Local Development
1. Copy `app-config.template.js` to `app-config.js` and fill in your `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
2. Start a local static server:
   ```bash
   npx serve .
   ```

> **Production Note:** Serve the app over **HTTPS** so the Service Worker, offline support, and PWA install prompt work properly.

### Cloudflare Pages Deployment
Set the following environment variables in Cloudflare Pages, and use `bash build.sh` as the build command to generate `app-config.js`:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

---

**Author:** Dr. Muhammad Afif Abdullah  
**Version:** 2.4.0
