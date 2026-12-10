# Tenzi registration form — launch setup

The registration form on `register.html` (tenzischool.com) follows the same
Apps Script pattern as the TFA Solutions mother-site contact form. Until the
steps below are done, `REGISTRATION_ENDPOINT` in `register.html` is empty and
the form runs in demo mode: it shows the thank-you panel but saves nothing.

## Steps (commit/launch session)

1. **Create the tracking sheet.** New Google Sheet, "Tenzi — Student
   Registrations", with header row:
   `Timestamp | Student First Name | Student Last Name | Date of Birth | Gender | Grade Applying For | School Year | Student ID | Previous School | Program Interest | Guardian Name | Guardian Relationship | Guardian Email | Guardian Phone | Street Address | City | State | ZIP | Emergency Contact Name | Emergency Relationship | Emergency Phone | Heard About | Additional Notes | Status`.
   File it in Control Center HQ. Copy its spreadsheet ID.
2. **Paste the ID** into `SPREADSHEET_ID` in `registration-form/Code.gs`.
3. **Deploy the script.** In the sheet: Extensions → Apps Script, replace the
   default file with `registration-form/Code.gs`, then Deploy → New deployment →
   Web app → Execute as: Me → Who has access: Anyone. Copy the web app URL.
4. **Wire the page.** Paste that URL into `REGISTRATION_ENDPOINT` in
   `register.html` (replacing the empty string).
5. **Test.** Submit the form on the live page: a row should appear in the
   sheet with Status "New", and a notification email should arrive at
   admin@tutorforafrica.com. Delete the test row after verifying.

## Troubleshooting

- Opening the web app URL in a browser should show "Tenzi registration form
  script is running." If it does not, the deployment is not live.
- Apps Script web apps answer a static page with no readable CORS response,
  so the page uses `no-cors`: the sheet row and the notification email are
  the confirmation of record, not the fetch response.
