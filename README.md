# Ciyarwa Fisabilillahi Foundation website

Static site, no build step. Open `index.html` in a browser, or upload the folder to any host.

## Structure
    index.html          page content, one section per block
    css/styles.css      all styles; colour tokens at the top (:root), light and dark themes
    js/main.js          enquiry form logic
    assets/images/      logo.jpg and your photos
    assets/favicon.svg  browser tab icon

## Change the colours
Edit the --s1 to --s6 tokens (sage palette), plus --deep and --gold, at the top of css/styles.css.

## Add gallery photos
In index.html, find "Our work in pictures". Replace a `<div class="ph">...</div>` with
`<img src="assets/images/borehole.jpg" alt="Borehole built in ..." loading="lazy" width="800" height="600">`
and edit the caption. Compress photos first (about 200 KB each, 1200 px wide).
Get consent before publishing photos of beneficiaries, especially children.

## Send enquiries to your email
1. Create a free key at web3forms.com using the foundation's email address.
2. In js/main.js set FORM_ENDPOINT = 'https://api.web3forms.com/submit' and ACCESS_KEY = 'your-key'.
3. Host on your own domain (Netlify, Cloudflare Pages, cPanel) and send a test enquiry.

Formspree works the same way: set FORM_ENDPOINT to your Formspree URL and leave ACCESS_KEY empty.

## Deploy
Netlify Drop (app.netlify.com/drop) or Cloudflare Pages: drag the folder in.
cPanel hosting: upload the contents to public_html.
