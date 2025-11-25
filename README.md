[readme.md (quick deploy & customization).txt](https://github.com/user-attachments/files/23743423/readme.md.quick.deploy.customization.txt)
# Roman Rentals — Static Site

## Files included
- `index.html`
- `styles.css`
- `script.js`
- `listings.json`
- `images/` (create this and add photos)

## Setup
1. Create a folder and put the files above inside.
2. Create an `images/` folder. Add:
   - `listing-101.jpg` (photo for the Comstock Dr listing)
   - `placeholder.jpg` (generic placeholder)
   - Or use remote image URLs in `listings.json` instead of local paths.

## Contact form
- Replace the `action` attribute in the contact form in `index.html` with your Formspree endpoint (`https://formspree.io/f/your-form-id`) or configure Netlify Forms (`data-netlify="true"`).
- Alternatively link to a Google Form for applications.

## Deploy
- **GitHub Pages:** push repo to GitHub and enable Pages in repo settings (select `main` or `gh-pages` branch).
- **Netlify:** drag & drop the site folder in Netlify's dashboard or connect the Git repo.
- **Vercel:** `vercel` CLI or connect Git repo.

## Customize
- Change the brand color in `styles.css` (`--brand`).
- Add more listings in `listings.json` following the same format.
- Replace contact email addresses and phone numbers in `index.html`.

## Legal notes
- Display accurate deposit/lease terms for each listing.
- Add fair housing language as required by local regulations.
