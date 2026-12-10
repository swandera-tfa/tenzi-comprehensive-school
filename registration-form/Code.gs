/**
* Tenzi Comprehensive School — student registration form handler.
*
* Receives POSTs from the registration form on tenzischool.com
* (register.html), appends each registration as a row in a tracking
* sheet, and emails a notification to the admin inbox.
*
* Deployment: see SETUP.md in this folder.
* (Extensions → Apps Script in the sheet → paste this file → Deploy →
* Web app → Execute as: Me → Who has access: Anyone. Then paste the web
* app URL into REGISTRATION_ENDPOINT in register.html.)
*/

// ── Configuration ──────────────────────────────────────────────────────────
// TODO (launch step): create the tracking sheet (see SETUP.md) and paste
// its ID here in place of the placeholder.
const SPREADSHEET_ID = "1ulw4ZWMNC5GdGBNdo0gxacDLRqEvhYCIl6s9DXKrnaY";
const NOTIFY_EMAIL = "admin@tutorforafrica.com";

/**
* Handles a form submission.
* Row written to the sheet, in the sheet's header order:
* Timestamp | Student First Name | Student Last Name | Date of Birth |
* Gender | Grade Applying For | School Year | Student ID |
* Previous School | Program Interest | Guardian Name |
* Guardian Relationship | Guardian Email | Guardian Phone |
* Street Address | City | State | ZIP | Emergency Contact Name |
* Emergency Relationship | Emergency Phone | Heard About |
* Additional Notes | Status
*/
function doPost(e) {
var p = (e && e.parameter) || {};
function v(name) {
return p[name] == null ? "" : String(p[name]).trim();
}
var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
sheet.appendRow([
new Date(),
v("first_name"),
v("last_name"),
v("date_of_birth"),
v("gender"),
v("grade_applying_for"),
v("school_year"),
v("student_id"),
v("previous_school"),
v("program_interest"),
v("guardian_name"),
v("guardian_relationship"),
v("guardian_email"),
v("guardian_phone"),
v("address_street"),
v("address_city"),
v("address_state"),
v("address_zip"),
v("emergency_name"),
v("emergency_relationship"),
v("emergency_phone"),
v("heard_about"),
v("additional_notes"),
"New"
]);
var student = (v("first_name") + " " + v("last_name")).trim() || "a new student";
var subject = "New student registration — " + student;
var body = [
"A new student registration came in from tenzischool.com.",
"It has been logged in the Tenzi registrations tracking sheet.",
"",
"Student: " + student,
"Grade applying for: " + (v("grade_applying_for") || "—"),
"School year: " + (v("school_year") || "—"),
"Guardian: " + (v("guardian_name") || "—") + " (" + (v("guardian_relationship") || "—") + ")",
"Guardian email: " + (v("guardian_email") || "—"),
"Guardian phone: " + (v("guardian_phone") || "—")
].join("\n");
MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
return ContentService
.createTextOutput(JSON.stringify({ result: "success" }))
.setMimeType(ContentService.MimeType.JSON);
}

/**
* Opening the web app URL in a browser shows this line — a quick way to
* confirm the deployment is live (see SETUP.md, troubleshooting).
*/
function doGet() {
return ContentService.createTextOutput("Tenzi registration form script is running.");
}
