# Anonymous visit email alerts

The website sends a small anonymous visit notification using FormSubmit's AJAX endpoint. Its documented AJAX method supports cross-origin requests from static websites and sends the submission to the target inbox. See:
- https://formsubmit.co/ajax-documentation
- https://formsubmit.co/documentation

## One-time activation

1. Open the live website once: https://narayanggggg.github.io/Misa-I-m-sorry-duriya-khatam-karte-hain.../
2. Check the inbox for `narayansingh965466@gmail.com` (also check Spam) for FormSubmit's activation email.
3. Click the activation link in that email. FormSubmit does not deliver alerts until the inbox owner activates the address.

After activation, open the site from a new private/incognito tab to test a fresh visit notification. The page limits repeat notifications to one per tab every 30 minutes.

## Privacy and limitation

The alert email contains only an India-time timestamp, page path, page title, and referrer origin when available. It does not deliberately submit a visitor's name, email address, or IP address. The notification provider necessarily receives the web request and may process connection metadata under its own privacy policy.

For privacy, note that the current FormSubmit endpoint includes the destination email address in the public page source. After activation, FormSubmit can issue a random endpoint identifier to replace the address. Do not share account passwords or verification codes; an endpoint identifier is not a password, but it should still be treated as configuration data.

This basic static-site notification is not tamper-proof and cannot confirm a visitor's identity.
