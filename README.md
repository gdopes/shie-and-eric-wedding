# Shie & Eric Wedding Website

## Deploy the website
1. Extract this ZIP.
2. Upload the contents of this folder (including `index.html`, `assets/`, and `.nojekyll`) to the root of your GitHub Pages repository.
3. Commit the changes and wait for GitHub Pages to finish deploying.

## RSVP connection (Web3Forms)
The RSVP form keeps its existing design and submits in the background to Web3Forms. Guests remain on the wedding webpage. The website uses the Web3Forms Access Key supplied by the couple. Web3Forms documents that Access Keys are intended for client-side use and are not secret API keys.

The form sends the guest name, attendance response, optional note, and wedding date. A success message is shown only after the service returns a successful response. If submission fails, the form remains available and displays an error.

## Important testing steps
1. Deploy the website files to GitHub Pages.
2. Open the published website and submit a clearly marked test RSVP.
3. Confirm the success message appears on the page.
4. Check the Web3Forms dashboard and the notification email to confirm the test submission arrived.
5. Delete or clearly mark the test submission before using the site with guests.

The Web3Forms free plan currently lists 250 submissions per month. Its free plan submission history is listed as 30 days. Google Sheets integration is not included in the free plan.
