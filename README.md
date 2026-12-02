# SCALEN — Early Access

Responsive single-page landing site and interactive product concept. The live form sends early access requests directly to the configured Web3Forms email destination.

## Waitlist
The two existing email forms use the official Web3Forms client API. Its access key is a public form identifier, not an account credential. No Vercel environment variables or Google Sheets configuration are required. An email and submission timestamp are sent after the visitor consents. Success is displayed only after the API confirms acceptance.

To verify production, submit one test email on the live website and check the destination inbox (including spam). Delete test entries before reporting signup numbers. The same normalized email is blocked after successful registration in the same browser for 90 days via a local hashed identifier. In-flight submissions are guarded across both forms, and supported browsers use Web Locks across tabs. Different browsers, private sessions, cleared site data or direct API requests can still create duplicate emails; count unique addresses manually. Global deduplication requires a shared server-side registry. Provider limits and spam filtering apply. Never use real customer data for test submissions.

The previous Google Sheets setup is inactive.

## Product status
Mission HQ, charts and approval flows are illustrative. No actual marketing actions are performed. SCALEN is in development.

## Deployment
Deploy the root static website on Vercel with the Other preset; the existing Git integration should build from main.
