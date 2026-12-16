/**
 * Paid printable packing checklist kit (PDF sold on Gumroad).
 * Paste your Gumroad product URL, e.g. "https://bringonplane.gumroad.com/l/packing-kit".
 * Empty = the promo card stays hidden on every page.
 */
export const PACKING_KIT_URL = "https://arjunannayak.gumroad.com/l/packing-checklist?wanted=true";
/** Price shown on the button. Keep it in sync with the Gumroad price. */
export const PACKING_KIT_PRICE = "$4";

/**
 * Free monthly email: "Get airline baggage rule changes" (NewsletterSignup.astro).
 * Paste the form's POST address from your email provider.
 *   Brevo:      the action="..." of the embedded form, e.g. "https://abc123.sibforms.com/serve/MUIFA..."
 *   MailerLite: "https://assets.mailerlite.com/jsonp/<account>/forms/<form>/subscribe"
 * Empty = the signup card stays hidden on every page.
 */
export const NEWSLETTER_FORM_ACTION = "https://fa7a104b.sibforms.com/serve/MUIFAFcAnDKgAPHlbnFy9W3uhc904UpUaPX8xBocIxQx5AXiMw8ZSch8PQLSebsLYdnjES3iTdkqyfOl86J00MIE6Ayqp-Hvs8BurZYk91TUA54InZYNrxhqVD0Mf6AF4R9myY6ztJxRRFBYL1KM2P-F3_uSeGeWcb59L6c82eMzti_pE0EWg318S6rko9IgbPdb_Xrn6lDJNp0D4Q==";
/** Name of the email field the provider expects. Brevo: "EMAIL". MailerLite: "fields[email]". */
export const NEWSLETTER_EMAIL_FIELD = "EMAIL";
/** Provider name shown in the small print ("Sent via Brevo"). */
export const NEWSLETTER_PROVIDER = "Brevo";
