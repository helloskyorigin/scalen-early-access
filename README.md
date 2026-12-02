# SCALEN — Early Access

Single-page launch site built from the approved reference. Clean light canvas, blue-purple typography, restrained shadows, Mission HQ concept, three capabilities, working cycle, audiences and early access. HTML, CSS, JavaScript; no screenshot backgrounds or paid database.

## Run locally
Open index.html for the visual page. To run the serverless form, use Vercel Dev or deploy to Vercel. Without configuration, the API returns an explicit unavailable status rather than claiming registration succeeded.

## Real waitlist setup
1. Open https://sheets.new and create a private spreadsheet called SCALEN Waitlist.
2. In that sheet, choose Extensions > Apps Script. Replace the default code with the contents of setup/Code.gs, then Save.
3. Select setupWaitlist in the function dropdown and click Run. Authorize the script under your Google account. It initializes the Waitlist tab, spreadsheet ID and a random private secret automatically. It preserves existing registrations and the existing secret if run again.
4. Choose Deploy > New deployment > Web app. Execute as Me; access Anyone (if your account permits). Copy the deployed /exec URL. Keep the spreadsheet itself private.
5. In Apps Script Project Settings > Script properties locate WAITLIST_SECRET. Copy its value directly to your Vercel project settings, never into chat or GitHub.
6. In the existing Vercel project Settings > Environment Variables add WAITLIST_SCRIPT_URL (the /exec URL) and WAITLIST_SECRET (the generated secret). Select Production and save. Redeploy the existing project.
7. Submit a test email on the live website. Confirm its row in the private Waitlist tab, then submit the same email again to verify duplicate handling. Delete your test record before counting genuine early users.

The browser uses /api/waitlist and only shows success after server confirmation. Apps Script validates and deduplicates submissions under a lock. This is a small pilot setup: add rate limiting or bot protection if abuse occurs. Google Apps Script quotas apply. No public spreadsheet or paid database is required.

## Product status
Mission HQ and the growth chart are illustrative. Watch concept opens a six-step walkthrough, not live marketing execution. SCALEN is in development. No fake user counts or performance claims.

## Deployment
Vercel supports the static index and Node serverless function under api/. GitHub Pages alone will not run the form API.
