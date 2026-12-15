# Shie & Eric Wedding Website — RSVP confirmation fix

## Deploy the Apps Script update first
1. Open `google-apps-script/Code.gs`.
2. Copy the complete file into your existing Apps Script project's `Code.gs`, replacing its contents.
3. Save.
4. Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy.
5. Keep Execute as: Me and Who has access: Anyone.

## Publish the website
Upload the **contents of this `shie-eric-wedding-site` folder** to the root of your GitHub Pages repository, replacing the existing website files.

## Important origin note
This version is configured for a standard GitHub Pages origin: `https://username.github.io`. If your published site uses a custom domain or a project-specific origin that differs, the origin allowlist must be adjusted to that exact HTTPS origin in both `index.html` and `google-apps-script/Code.gs`.

## Test
Submit one clearly labeled test RSVP from the published website and verify that the test row appears in the `RSVP Responses` tab. A browser message alone is not proof that the spreadsheet write succeeded.
