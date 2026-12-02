# SCALEN — Early Access

Single-page launch site built from the approved reference. Clean light canvas, blue-purple typography, restrained shadows, Mission HQ concept, three capabilities, working cycle, audiences and early access. HTML, CSS, JavaScript; no screenshot backgrounds or paid database.

## Run locally
Open index.html for the visual page. To run the serverless form, use Vercel Dev or deploy to Vercel. Without configuration, the API returns an explicit unavailable status rather than claiming registration succeeded.

## Real waitlist setup
1. Create a **private** Google Sheet and copy its ID from the spreadsheet URL (between /d/ and /edit).
2. In Extensions > Apps Script paste setup/Code.gs.
3. In Apps Script Project Settings > Script properties add WAITLIST_SHEET_ID (spreadsheet ID) and WAITLIST_SECRET (long random secret, at least 32 characters).
4. Deploy > New deployment > Web app. Execute as Me; access Anyone (if your account permits). Copy the /exec URL. Keep the spreadsheet private.
5. Import this repo into Vercel. Use Other preset, no build command, project root as output. Add server-side environment variables WAITLIST_SCRIPT_URL (the /exec URL) and WAITLIST_SECRET (same secret as in Apps Script).
6. Redeploy and submit a test email. Verify its row in the private Waitlist tab. Submit the same email again to verify duplicate handling. Delete the test entry before counting genuine early users.

Never commit secrets. The browser uses /api/waitlist and only shows success after server confirmation. The script validates and deduplicates email under a lock. This is a small pilot setup; add rate limiting or bot protection if abuse occurs. Apps Script quotas apply.

## Product status
Mission HQ and the growth chart are illustrative. Watch concept opens a six-step walkthrough, not live marketing execution. SCALEN is in development. No fake user counts or performance claims.

## Deployment
Vercel supports the static index and Node serverless function under api/. GitHub Pages alone will not run the form API.
