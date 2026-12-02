# Anonymous website visit email alerts

This site is hosted as a static GitHub Pages page. A static page cannot safely send email directly, so this setup uses Google Apps Script as a small mail endpoint.

The alert includes the timestamp (India time), page path, page title, and referring website origin only. It does not collect IP addresses, names, email addresses, precise location, browser fingerprints, or full referrer URLs.

The endpoint is rate-limited to one email per minute and a maximum of 30 alerts per day.

## 1. Create the mail endpoint

1. Open https://script.new while signed in to the Google account that should send the alerts.
2. Replace the starter code with the contents of `google-apps-script/Code.gs` from this repository.
3. In **Project Settings**, under **Script Properties**, add:
   - Property: `ALERT_EMAIL`
   - Value: the Gmail inbox where alerts should arrive.
4. Set the project time zone to **Asia/Kolkata**.

## 2. Deploy it

1. Click **Deploy → New deployment** and select **Web app**.
2. Set **Execute as** to **Me**.
3. Set **Who has access** to **Anyone**.
4. Click **Deploy**, approve Google's requested permissions, and copy the Web app URL ending in `/exec`.

The endpoint URL will be visible in the website's public source after setup. Never put a Gmail password, Google token, or other secret in the website code. The endpoint includes a cooldown and daily sending cap, but is not intended to withstand deliberate abuse.

## 3. Connect the website

1. Open `index.html` in this repository.
2. Find `VISIT_ALERT_ENDPOINT`.
3. Paste the Web app URL between the quotes.
4. Commit the change and let GitHub Pages publish it.

The page sends one alert per browser tab every 30 minutes. Browser privacy settings, blockers, network restrictions, or mail quotas can prevent an alert from arriving. This is not proof of who opened the page.

## 4. Verify

Open the published page in a private/incognito window after the endpoint URL is configured and the site has updated. Check the Gmail inbox (including Spam).

## Privacy notice

The page displays a short notice that anonymous visit alerts are sent to the site owner. Do not use this setup to identify or track a person; it does not establish who visited.
