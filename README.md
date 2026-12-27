![SkillBridge](screenshots/skillbridge-banner.png)

# AI-assisted webinar campaign

A B2B email campaign that takes people from webinar invitation to sales follow-up. Built with **HubSpot, n8n and Claude**.

## Why I built this

Picture the day after a good webinar. The attendee list is long, and everyone is happy with the number.

Somewhere in that list, one person asked about the price. Another needs to hire before summer. A third was only curious. The next email they get is the same for all three: "Thank you for joining."

The questions are still there, waiting in a spreadsheet. The list is big, everyone is busy, and reading it takes time. When someone finally calls the person who asked about the price, the interest may already be gone.

I saw this problem at my previous company, and it stayed with me. The webinar did its job. The opportunities slipped away afterwards, in the silence.

So I asked myself: **what if every question was read right away, and each person got a follow-up that fits?**

This project is my answer. AI reads what people wrote, HubSpot sends the right emails, and a person steps in when it matters.

## About SkillBridge

SkillBridge started as a hackathon project at Junction 2026. The idea: your skills say more than your CV. For this campaign I turned it into a fictional B2B company with two products:

- **Hire** helps companies find candidates by skills, not only by keywords in a CV.
- **Grow** helps companies see the skills of their own people and move them into new roles.

The webinar is called **"Hiring beyond the CV: find the skills your filters miss"**. The company details and all contacts are made up.

## What it does

- **Cleans the list:** removes duplicates and people without marketing consent
- **Invites by need:** Claude reads each message and chooses Hire, Grow or Skip, so people get the invitation that fits
- **Follows the person:** reminder, confirmation, day-before email, then "thank you" or "sorry we missed you"
- **Finds buying signals:** questions about price, a demo or a deadline become a sales task with a draft reply
- **Nurtures the rest:** three helpful emails, which stop when someone asks for a demo
- **Knows when to stop:** complaints and privacy requests get no automatic email, and a person reads them first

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

**After the webinar, in HubSpot:**

![HubSpot workflow C sends the right follow-up after the webinar](screenshots/workflow-c-after.png)

I shortened every waiting time to 5 minutes for testing, so the screenshots show minutes, not days.

## The link to account-based marketing

In B2B, a company buys, not one person. My test data shows why this matters. Four people from the same hotel group joined the webinar:

- one needs 40 seasonal staff by May
- two said nothing
- one is annoyed, because they had asked to be removed from the emails

Looked at one by one, these are four separate contacts. Looked at together, this is one account with a real need, and one relationship to repair before sales calls.

Today the campaign works person by person. It gives sales the signals that ABM needs: who came, what they asked and how urgent it is. **My next step would be to group these signals by company**, so sales sees the whole account and marketing can plan the next message for that account.

## Results

I ran the main path with my own test contact, from the invitation to the demo request. The emails arrived in the right order, and the demo form created a sales task.

![The campaign emails in my test inbox](screenshots/emails-in-inbox.png)

I also compared Claude's choices with an answer key:

| Test | Correct |
|---|---|
| Hire, Grow or Skip, before the webinar | 30 of 31 |
| Call, Nurture or Review, after the webinar | 13 of 15 |

**What went wrong first:** someone asked "Do you have open positions for warehouse work?" Claude thought it was a company that wanted to hire. It was a job seeker. I had never told Claude that these messages are written *to* SkillBridge. I added that, and it got the answer right. The same question is also in the full list, so it helped the 30 of 31.

**What is still not perfect:** after the webinar, Claude was too careful twice and chose Review. No wrong email goes out, but one of them was a warm lead who would wait longer.

It is a small test with made-up data, and Claude helped me write the answer key. It shows that the idea works, not how it would perform with real customers.

## What I would test next with real contacts

**Short review:** the workflows run from start to finish, and Claude is good at sorting short messages. What I cannot know from made-up data is how real people react to the emails.

If you want to take this further, I suggest these tests, one at a time:

1. **The invitation subject line.** Send "Good candidates your CV search misses" (a problem) to one half of the list and "Webinar: hire by skills, not keywords" (the topic) to the other half. Compare registrations, not opens, because some email apps open messages automatically.
2. **The speed of follow-up.** Measure how long it takes from a buying question to the first reply from sales, before and after using the campaign.
3. **Claude's choices on your own messages.** Let a colleague label 50 real questions first, then compare. Check that you are allowed to use the data this way.
4. **The account view.** Group attendees by company and ask sales if it helps them choose who to contact first.

## Tech stack

- **HubSpot:** contacts, forms, ten emails and five workflows
- **n8n:** reads the files, applies the rules and connects the tools
- **Claude (Haiku 5.5):** reads the free text and drafts replies for sales

Claude gets only the job title and the message, not the contact name or email address. With real contacts, this would also need a privacy review.

## Try it yourself

You are welcome to download this project and test it with your own accounts.

### What you need

- n8n
- A HubSpot account with workflows and marketing emails. A free developer test account works.
- A Claude API key. One full run asks 51 short questions and should cost less than $0.10.

### Steps

1. **Make your own keys.** In n8n, add an Anthropic credential and a HubSpot credential. Give the HubSpot key access to contacts and contact properties only. Set a small spend limit in the Claude Console.
2. **Import** the three files in `workflows/` into n8n and choose your credentials in the Claude and HubSpot steps. Run `0 Set up HubSpot` once.
3. **Build the five HubSpot workflows** with [hubspot-workflows.md](hubspot-workflows.md).
4. **Prepare the data.** Copy the two files in `data/` to a private folder named `my-test-files`. In the copies, put your own email address in the first row.
5. **Test before the webinar.** Run `1 Before the webinar`, upload your copy of `1_contacts.csv` and open the Score step.
6. **Test after the webinar.** Run `2 After the webinar`, upload your copy of `2_webinar_attendance.csv` and open the Score step.

### Keep it safe

- Never put keys, form links or your copies of the data files in a repository. The `.gitignore` file blocks the usual names, but check yourself too.
- Leave the n8n workflows unpublished and start them by hand.
- When you are done, turn off the HubSpot workflows and delete both keys.

## Project structure

```
├── workflows/             # Three n8n workflows: setup, before and after the webinar
├── hubspot-workflows.md   # How to build the five HubSpot workflows
├── code/                  # The code and both prompts, easy to read
├── emails/                # The ten campaign emails
├── prompts/               # A prompt for writing emails like these
├── data/                  # Made-up contacts and attendance, with an answer key
└── screenshots/           # The workflows and the test inbox
```
