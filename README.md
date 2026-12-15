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

## RSVP submission update (explicit confirmation)
This version uses a hidden iframe POST and an Apps Script HTML response with `postMessage`. It avoids the previous `fetch(..., mode: 'no-cors')` flow and lets the page display success only after the script confirms the spreadsheet append.

After replacing `Code.gs`, deploy a **New version** of the existing Web App. Keep **Execute as: Me** and **Who has access: Anyone**. Then upload the updated website files to GitHub Pages. Test with a clearly marked test name and verify the row in `RSVP Responses`.

The Web App URL is already configured in `index.html`. If the form times out, verify the deployment version/access and Apps Script Executions for errors.


## RSVP visual refinement
The RSVP section has a more formal invitation-card presentation, refined attendance selection cards, improved field styling, and clearer submission states. The Apps Script submission mechanism and endpoint have been retained. Deploy the Apps Script source and website package as described above before testing live submissions.
