# Shie & Eric Wedding Website

## Deploy the website
1. Extract this ZIP.
2. Upload the contents of this folder (including `index.html`, `assets/`, and `.nojekyll`) to the root of your GitHub Pages repository.
3. Commit the changes and wait for GitHub Pages to finish deploying.

## Important: update the Google Apps Script before testing RSVP
The website already points to your deployed Web App URL. The Apps Script must also be updated to write to the correct spreadsheet. The included `google-apps-script/Code.gs` is configured for spreadsheet ID `10oC4nb0VW-igQYVsy74PpMcnxRMnIfkIQls__dtvdoY` and creates/uses a tab named `RSVP Responses`.

1. Open your Apps Script project.
2. Replace the entire contents of `Code.gs` with the included file.
3. Save.
4. Select **Deploy → Manage deployments**.
5. Edit the existing Web App deployment (pencil icon), choose **New version**, and deploy. Keep **Execute as: Me** and **Who has access: Anyone**.
6. Open the Web App URL ending in `/exec`. It should return JSON indicating `status: ready` and the spreadsheet name.
7. Submit a test RSVP from the published wedding site. Verify the row in the `RSVP Responses` tab.

If the deployment access setting is not `Anyone`, public guest submissions may be blocked. The Apps Script must be authorized by the spreadsheet owner to write to the destination sheet.

## RSVP behavior note
The static website sends the RSVP using a `no-cors` browser request to Apps Script. Browsers do not expose the Apps Script response to this page in that mode. Therefore, the on-page message means the browser sent the request; it cannot independently confirm that the row was written. Always verify a test submission in Google Sheets. The Apps Script `doGet` endpoint is a basic health check, not a proof of successful writes.
