# City Care Clinic Website

A lightweight, bilingual clinic website for sharing clinic information, doctor availability, and booking check-ups via WhatsApp. No build step or backend required.

## Features

- **Clinic information** — About, services, contact, and visit details
- **Doctor schedule** — Weekly availability table (morning / evening slots)
- **WhatsApp appointments** — Form builds a pre-filled message and opens WhatsApp
- **English & Hindi** — Language prompt on first visit; preference saved in the browser
- **System theme** — Light or dark mode follows the visitor’s OS setting (`prefers-color-scheme`)
- **Responsive layout** — Works on mobile and desktop

## Quick start

### Option 1: Open locally

1. Clone or download this repository.
2. Open `index.html` in your browser.

```bash
git clone https://github.com/YOUR_USERNAME/webdocsite.git
cd webdocsite
# Windows
start index.html
# macOS
open index.html
# Linux
xdg-open index.html
```

### Option 2: Local server (recommended)

Some browsers restrict features when opening files directly. Use any static server:

```bash
# Python 3
python -m http.server 8080

# Node.js (if npx is available)
npx serve .
```

Then visit `http://localhost:8080`.

## Project structure

```
webdocsite/
├── index.html          # Main page and content sections
├── css/
│   └── styles.css      # Layout, components, system light/dark theme
├── js/
│   ├── app.js          # Language, navigation, appointment → WhatsApp
│   └── i18n.js         # English and Hindi translation strings
└── README.md
```

## Customization

### 1. WhatsApp number

Edit `js/app.js` and set your clinic’s WhatsApp number (country code + number, no `+` or spaces):

```javascript
var WHATSAPP_NUMBER = "919876543210";
```

### 2. Clinic content

| What to change | Where |
|----------------|--------|
| Address, phone, schedule table, services | `index.html` |
| All user-facing text (EN / HI) | `js/i18n.js` |
| Colors, fonts, spacing | `css/styles.css` |

Update both `index.html` and `js/i18n.js` when changing text so both languages stay in sync.

### 3. Doctor schedule

Edit the table in the `#schedule` section of `index.html`. Status labels (`Open`, `Half day`, `Closed`) are translated via `data-i18n` keys in `i18n.js`.

### 4. Reset language prompt (testing)

Clear the stored language in the browser console:

```javascript
localStorage.removeItem("clinic-lang");
location.reload();
```

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch `main` (or `master`) and folder `/ (root)`.
5. Save. The site will be available at `https://YOUR_USERNAME.github.io/webdocsite/`.

> If the repository name is not `webdocsite`, the URL path will match your repo name.

No build command is needed; GitHub Pages serves the static files as-is.

## How it works

```mermaid
flowchart LR
  A[Visitor opens site] --> B{Language saved?}
  B -->|No| C[Language overlay]
  B -->|Yes| D[Main site]
  C --> D
  D --> E[Browse sections]
  E --> F[Fill appointment form]
  F --> G[WhatsApp opens with message]
```

- **Theme**: CSS variables switch under `@media (prefers-color-scheme: dark)`.
- **Language**: Stored in `localStorage` under key `clinic-lang` (`en` or `hi`).
- **Appointments**: Form data is encoded into a WhatsApp `wa.me` link; the visitor sends the message from their own WhatsApp account.

## Tech stack

- HTML5
- CSS3 (custom properties, `prefers-color-scheme`)
- Vanilla JavaScript
- [Google Fonts](https://fonts.google.com/) — DM Sans, Noto Sans Devanagari

## Browser support

Modern browsers that support:

- CSS `prefers-color-scheme`
- `localStorage`
- ES5+ JavaScript

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-change`).
3. Commit your changes (`git commit -m "Add your change"`).
4. Push to the branch (`git push origin feature/your-change`).
5. Open a Pull Request.

## License

This project is open source. Add a license file (e.g. [MIT](https://choosealicense.com/licenses/mit/)) if you plan to publish it publicly.

---

**Note:** Replace placeholder clinic details (name, address, phone, doctor schedule) with your real information before going live.
