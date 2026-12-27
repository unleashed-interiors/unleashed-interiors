# Unleashed Interiors — Pup & Kit

A static website for a Los Santos interior design studio. No dependencies, build command, payment system, external fonts, or backend.

## Open locally
Extract the ZIP and open index.html in a web browser. Your uploaded images, CSS and JavaScript are included.

## Publish to GitHub Pages
For the existing site, upload the files inside this ZIP to the existing repository root on the main branch, replacing index.html, styles.css, script.js and README.md and adding any missing assets. If version 2 is already deployed, only index.html, styles.css, and script.js need replacing for the consulting update. Keep the existing GitHub Pages deployment settings. The website URL and QR code remain unchanged.

## Publish to Cloudflare Pages
Create a Pages project using direct upload, then upload the extracted folder containing index.html (or the ZIP if accepted by the upload interface). No framework or build command is required.

## Customization
- Unleashed Interiors is a proposed working name; change the text and metadata in index.html and this README if the owners choose a different name.
- The gallery data is in script.js. The originalPhotos and noirPhotos arrays contain separate projects. To add a photo, put it in assets and append a row to the appropriate array with filename (without .webp), title, category and alt text. The private category is deliberately separate from Main spaces.
- The design request form intentionally generates a copyable message. It does not transmit or store data. The form allows clients to choose full-service interior design or hourly design consulting. No specific hourly price is published. Edit the contact section in index.html to add the actual in-city phone number or approved contact link when supplied. No contact credentials or project names have been invented.
- The provided interior screenshots are grouped by project and room type. The project titles are descriptive working names, not client names or property addresses. Original screenshots are preserved and no additional imagery misrepresents work.
