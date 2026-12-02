/**
 * Anonymous page-visit email alert for this GitHub Pages site.
 * Configure ALERT_EMAIL in Apps Script Script Properties before deploying.
 * No IP address, name, email, precise location, fingerprint, or full referrer is collected.
 */
function doPost(e) {
  const properties = PropertiesService.getScriptProperties();
  const recipient = properties.getProperty("ALERT_EMAIL");
  if (!recipient) return output_("not-configured");

  const params = (e && e.parameter) ? e.parameter : {};
  const page = clean_(params.page, 300);
  const title = clean_(params.title, 120);
  const source = clean_(params.source, 120);

  if (!/^https:\/\/narayanggggg\.github\.io(?:\/|$)/i.test(page)) {
    return output_("ignored");
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const cache = CacheService.getScriptCache();
    if (cache.get("visit_alert_cooldown")) return output_("rate-limited");

    const dateKey = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd");
    const countKey = "visit_alert_count_" + dateKey;
    const count = Number(properties.getProperty(countKey) || "0");
    if (count >= 30) return output_("daily-limit");

    const timestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm:ss a");
    const body = [
      "Someone opened your page.",
      "",
      "Time (India): " + timestamp,
      "Page: " + (page || "Not available"),
      "Page title: " + (title || "Not available"),
      "Source: " + (source || "Direct / referrer not shared"),
      "",
      "This alert is anonymous. No visitor identity or IP address was collected."
    ].join("\n");

    MailApp.sendEmail({
      to: recipient,
      subject: "Your website was visited",
      body: body,
      name: "Website Visit Alert"
    });

    properties.setProperty(countKey, String(count + 1));
    cache.put("visit_alert_cooldown", "1", 60);
    return output_("sent");
  } finally {
    lock.releaseLock();
  }
}

function clean_(value, maxLength) {
  return String(value || "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function output_(message) {
  return ContentService.createTextOutput(message).setMimeType(ContentService.MimeType.TEXT);
}
