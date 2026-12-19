# 22 Focus Investment Rentals

Installable app for the group's 13 rental houses (TT1–TT13). It opens the rentals Google Apps Script web app full screen and installs on Android (Chrome: "Install app") and iPhone (Safari: Share > "Add to Home Screen").

- Tenants open their private link (`…/?t=…`, sent from the admin page). If the installed app has no link saved (for example on iPhone), it asks for it once.
- Committee members open `…/?admin` and sign in with the admin PIN.
- `…/?reset` clears the saved choice on that phone.

No rent data is stored here; it stays in the Google Sheet.
