# Shie & Eric Wedding Invitation

A responsive static wedding invitation site prepared for free GitHub Pages hosting.

## Included

- `index.html`: responsive invitation site, countdown, story, photo gallery/lightbox, event details, calendar download, and RSVP form.
- `assets/`: optimized WebP photographs and an `.ics` calendar event.
- `google-apps-script/Code.gs`: optional Google Sheets RSVP endpoint.

## Before publishing

The first-draft event details carried into this version are:

- Date: January 30, 2027
- Ceremony: Our Lady of Peace and Good Voyage, 1:00 PM (guest arrival 12:30 PM)
- Reception: Palazzo Antonio, Tibig, Lipa City, Batangas, 4:00 PM

Please verify these details and the dress-code wording against the couple's final invitation before distributing the public link. The dress-code palette is retained from the first draft; exact attire instructions were not available in the source extract.

## Connect RSVP to Google Sheets

1. Create a Google Sheet for guest replies.
2. Open **Extensions → Apps Script**.
3. Paste `google-apps-script/Code.gs` into the editor and save.
4. Select **Deploy → New deployment → Web app**.
5. Set **Execute as** to your account and **Who has access** to **Anyone**. Deploy and authorize the script.
6. Copy the Web app URL. In `index.html`, replace the empty value in `const RSVP_ENDPOINT = '';` with that URL.
7. Submit a test RSVP and confirm that a row appears in the `RSVP Responses` tab.

Anyone with the deployed endpoint URL can submit a reply. Treat the linked spreadsheet as private and share it only with the people managing guest responses. The browser form uses `no-cors` mode, so it cannot inspect the endpoint's response; confirm successful writes directly in the Sheet during testing.

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `shie-and-eric-wedding`.
2. Upload the **contents** of this folder (not the enclosing folder) to the repository's root.
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish. GitHub will show the published URL in the Pages settings.
5. Open the URL on a phone and desktop. Test every navigation link, both map links, calendar download, gallery viewer, countdown, and an RSVP test.

GitHub Pages is static hosting. The RSVP records are stored by the separate Google Apps Script endpoint, not by GitHub Pages.

## Local preview

Run a local static server from this directory, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Configuration points

- Wedding countdown and event date: `WEDDING_DATE` in `index.html`.
- RSVP destination: `RSVP_ENDPOINT` in `index.html`.
- Event details, map links, story copy and gallery captions: edit the corresponding markup in `index.html`.
- Calendar event: update `assets/shie-and-eric-wedding.ics` if the date or schedule changes.

## Verified details retained from the first draft

- Dress code: **Timeless Brown**.
- Palette: Deep Mocha (`#4A2C2A`), Taupe Brown (`#8C7461`), Caramel (`#B5763A`), Warm Beige (`#DDCBB6`), and Soft Ivory (`#F3EDE1`).
- Soft Ivory and pure white are reserved for the bride; avoid neon or overly bright colours.
- Ceremony arrival 12:30 PM, ceremony 1:00 PM, reception 4:00 PM.


## Latest design update
- The opening hero cycles through TOP 1 to TOP 5 with a gentle crossfade.
- Added the supplied monogram, names artwork, and full wedding logo.
- Added the entourage section using the supplied ENTOURAGE.xlsx list.
- Connected the RSVP form to the supplied Google Apps Script Web App URL.
