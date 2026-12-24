# R.D. Sulzberger Roofing website

Static site for https://rdsulzbergerroofing.com, served by Cloudflare Pages from the root of the `main` branch. There is no build step.

`_worker.js` receives the forms and needs the `CRM_ENDPOINT` secret, which is set in Cloudflare and never stored here.
