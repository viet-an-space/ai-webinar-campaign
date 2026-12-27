# Build the HubSpot workflows

HubSpot workflows cannot be exported as files, so here is how to build all five. The screenshots are in `screenshots/`.

**Before you start**

- Run `workflows/0-set-up-hubspot.json` in n8n. It creates the four contact properties.
- Create two HubSpot forms: a webinar registration form and a demo request form. Both need an email field.
- Create the ten emails from `emails/campaign-emails.md` as automated emails. Link the buttons to your own forms.
- In A, C and D, keep the condition **Email is equal to your own address**. It stops the test from emailing anyone else.
- In A, C and D, turn on **Records can repeat runs**.
- A HubSpot developer test account sends marketing emails only to its own users, so use the address you log in with.
- For a quick test, set every delay to 5 minutes.

| Workflow | Starts when | Steps |
|---|---|---|
| **A. Invite** | Webinar status is `Invite`, and Email is yours | Set as marketing contact. Branch on Webinar segment: `Hire` gets email 1a, `Grow` gets email 1b. Wait 3 days. If the status is still `Invite`, send email 2. |
| **B. Registered** | The registration form is submitted | Set Webinar status to `Registered`. Send email 3. Wait until the day before the webinar, 10:00. Send email 4. |
| **C. After** | Webinar status is `Attended` or `Missed`, and Email is yours | One branch, in this order. **1. Follow-up is `Review`:** create a task, send no email. **2. `Attended`:** send email 5. **3. `Missed`:** send email 6. After email 5 or 6, if the follow-up is `Call`, create a sales task. |
| **D. Nurture** | Follow-up is `Nurture`, status is `Attended` or `Missed`, and Email is yours | Wait 3 days, check that the follow-up is still `Nurture`, send email 7. Wait 7 days, check again, send email 8. Wait 7 days, check again, send email 9. |
| **E. Demo request** | The demo form is submitted | Set Webinar follow-up to `Call`. Create a sales task. |

**Why the order in C matters:** HubSpot uses the first path that fits. `Review` comes first, so a person who asked to be deleted does not get a thank-you email.

**B and E start for anyone who submits the form.** Keep your form links private while you test.
