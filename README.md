# AI-assisted webinar campaign

A B2B webinar campaign that runs from invitation to sales follow-up, built with **HubSpot, n8n and Claude**.

Claude reads the free text that rules cannot handle. HubSpot sends the emails. A person checks anything sensitive.

> SkillBridge and all contacts are fictional. Emails went only to my own test addresses, so I report no open or click rates.

![HubSpot workflow C sends the right follow-up after the webinar](screenshots/workflow-c-after.png)

## The problem

After a webinar, everyone often gets the same email. A person who asked for a price waits, and a person who asked to be deleted gets a "thank you".

## How it works

```mermaid
flowchart TD
    A[Contact list] --> B[Rules: duplicates and consent]
    B --> C{{Claude: Hire, Grow or Skip?}}
    C -->|Hire or Grow| D[HubSpot: invitation and reminder]
    C -->|Skip| X[No email]
    D --> E[HubSpot: confirmation and day-before reminder]
    E --> F[Webinar]
    F --> G[Rules: attended or missed]
    G --> H{{Claude: Call, Nurture or Review?}}
    H -->|Nurture or Call| I[HubSpot: thank-you or recording]
    I -->|Nurture| N1[Nurture email 1: practical tip]
    N1 -->|7 days| N2[Nurture email 2: customer example]
    N2 -->|7 days| N3[Nurture email 3: demo offer]
    I -.->|Call| J[Sales task with a draft reply]
    H -.->|Review| K[No email. A person reads it]
```

If someone asks for a demo during the nurture emails, the emails stop and sales gets a task.

For testing, I shortened every waiting time in HubSpot to 5 minutes. That is why the screenshots show 5 minutes, not days.

## Design choices

- **Rules first, AI second.** Consent, duplicates and attendance are decided by rules, not by AI.
- **When in doubt, no email.** Complaints, privacy requests and broken AI answers go to a person.
- **AI never sends its own words.** A person edits and approves the campaign emails, and sales checks every draft reply.

## Security and privacy

- **No keys in this repository.** The Claude and HubSpot keys are stored as n8n credentials. The HubSpot key can only read and write contacts and their properties.
- **No real recipients.** Every contact uses an `example.com` address, which is reserved for examples. The HubSpot workflows that start from a property also check for my own address.
- **Little personal data.** Claude gets the job title and the text the person wrote, not their name or email address. The text itself can still contain personal details.
- **Text from strangers is not trusted.** The prompts treat it as text to sort, Claude can only choose from fixed answers, and links are removed from draft replies. One test question tries to give Claude orders.
- **Limits.** A run stops above 100 rows, long texts are cut, and the upload forms need an n8n login.

This is a demo. With real contacts it would also need a privacy review and a rule for how long data is kept.

## Results

I ran the full path with my own test contact: invitation, reminder, registration, thank-you and nurture emails. Then I sent the demo form. HubSpot changed the contact to Call and made a sales task.

![The campaign emails in my test inbox](screenshots/emails-in-inbox.png)

| Test | Correct |
|---|---|
| Segment before the webinar | 30/31 |
| Follow-up after the webinar, test questions | 13/15 |

**A mistake I found and fixed:** in the first small test, Claude read "Do you have open positions for warehouse work?" as a company that wants to hire. It was a job seeker. The prompt never said that these messages are written *to* SkillBridge. I added that context and told Claude to check for non-buyers first. The same message is in the full contact list, so part of the 30/31 comes from that fix.

**The mistakes that are left:**

- "Just browsing, not buying anything right now." Claude chose Skip, the answer key says Hire.
- "Can you show this to our leadership team in the second week of February?" Claude chose Review, the key says Call.
- "Is the skill score explainable to a candidate who was rejected?" Claude chose Review, the key says Nurture.

Both follow-up mistakes went to Review. No wrong email goes out, but a person has to read them, and a warm lead could wait longer.

**What this does not prove:** the sample is small, the data is fictional, and Claude helped draft the answer key.

## What I would test next with real contacts

The invitation subject line. Version A names a problem: "Good candidates your CV search misses". Version B names the topic: "Webinar: hire by skills, not keywords". I would split the list in half at random and compare **registrations per delivered email**, not opens, because some email apps open messages automatically. I would set the end date before sending and not stop early because one version is ahead.

## Run it yourself

You are welcome to download this project and test it with your own accounts. You need n8n, a HubSpot account with workflows and marketing emails (a free developer test account works) and a Claude API key. One full run asks Claude 51 short questions and should cost less than $0.10.

1. **Make your own keys.** In n8n, add an Anthropic credential and a HubSpot credential. Give the HubSpot key access to contacts and contact properties only. Set a small spend limit in the Claude Console.
2. **Import** the three files in `workflows/` into n8n and choose your credentials in the Claude and HubSpot steps. Run `0 Set up HubSpot` once.
3. **Build the five HubSpot workflows** with [hubspot-workflows.md](hubspot-workflows.md).
4. **Prepare the data.** Copy the two files in `data/` to a private folder named `my-test-files`. In the copies, put your own email address in the first row.
5. **Test before the webinar.** Run `1 Before the webinar`, upload your copy of `1_contacts.csv` and open the Score step.
6. **Test after the webinar.** Run `2 After the webinar`, upload your copy of `2_webinar_attendance.csv` and open the Score step.

Keep it safe:

- Never put keys, form links or your copies of the data files in a repository. The `.gitignore` file blocks the usual names, but check yourself too.
- Leave the n8n workflows unpublished and start them by hand.
- When you are done, turn off the HubSpot workflows and delete both keys.

| Folder | What is in it |
|---|---|
| `workflows/` | The n8n workflows: one for setup, one before and one after the webinar |
| `hubspot-workflows.md` | How to build the five HubSpot workflows |
| `code/` | The code from the n8n Code steps, including both prompts |
| `emails/` | The ten campaign emails, with two subject lines each |
| `prompts/` | A prompt for writing emails like these |
| `data/` | Fictional contacts and attendance, with an answer key |
| `screenshots/` | All five HubSpot workflows, one n8n workflow and the test inbox |

Claude helped me plan this project and drafted the code and the emails. I set up the tools, built the HubSpot workflows with help from HubSpot's own AI assistant, reviewed the emails and tested the results.
