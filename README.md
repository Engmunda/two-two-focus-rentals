# 22 Focus Investment Rentals

Two separate installable apps for the group's 13 rental houses (TT1–TT13). Both open the rentals Google Apps Script web app full screen. No rent data is stored here; it stays in the Google Sheet.

| App | Address | Who |
|---|---|---|
| **22 Focus Rent** (tenant) | `/tenant/?t=<token>` | Each tenant, from the private link sent from the admin page. Opens only that tenant's statement, deposit and agreement. |
| **22 Focus Admin** | `/admin/` | Committee members; sign in with the admin PIN. |

- Install: Android Chrome menu > "Install app"; iPhone Safari Share > "Add to Home Screen".
- If the tenant app has no link saved (for example on iPhone), it asks for the link once. `/tenant/?reset` clears it.
- Old links (`/?t=…`) forward to the tenant app. The root has no app of its own.
