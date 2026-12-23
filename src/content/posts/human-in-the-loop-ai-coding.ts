import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "human-in-the-loop-ai-coding",
  title: "Human-in-the-loop AI coding: a developer decides what ships",
  seoTitle: "Human-in-the-loop AI coding: who decides what ships",
  description:
    "What human-in-the-loop AI coding means in practice: the person who asked checks the change on a live preview, and a developer decides what ships.",
  date: "2026-10-27",
  updated: "2026-12-15",
  author: "The Butterneck team",
  tags: ["human in the loop", "AI coding agents", "code review", "AI safety", "developer workflow"],
  cover: {
    src: "/blog/cover-human-in-the-loop-ai-coding.png",
    alt: "Butterneck blog cover: Human-in-the-loop AI coding — the AI makes the change, a developer decides what goes live",
    width: 1200,
    height: 630,
  },
  body: `
Coding assistants can now edit a real project. Give Cursor, Claude Code, or Antigravity a clear request and a folder, and it will usually find the right file and make the change.

So the obvious next step is to let it go all the way: take the request, change the code, open the pull request, merge it, ship it. Some tools do that.

Butterneck doesn't. It lets the product team hand requests to the AI directly, and then it stops. It never merges. It never opens a pull request. It never deploys. A developer looks at the result and decides whether it goes live.

This post explains why.

> **Why Butterneck never merges, in short:** Butterneck lets a product manager or another stakeholder ask an AI coding agent for a change, and the agent edits the project on the developer's computer with the CLI they already use (Cursor, Claude Code or Antigravity), but Butterneck never opens a pull request, merges or deploys. The person who asked checks the result on a live preview, and a developer, who checks the code the requester can't review, decides first what ships through the team's existing release process.

> **Human-in-the-loop for coding agents** means an AI coding agent can propose and make changes, but a person approves the steps that matter before anything reaches users. The agent does the work; a human holds the decision points: the plan, risky actions, the result, and the release.

## The four approval points

A coding agent's work has four places where a person can step in:

- **Plan.** Someone approves what the agent intends to do before it starts.
- **Action.** Someone approves individual steps while it works, like running a command or touching a file.
- **Preview.** Someone checks the result on a running copy of the app.
- **Ship.** Someone decides whether the change goes live.

Tools put these gates in different places. Upsun Dispatch can be set to pause a run started from a Jira, Linear or GitHub issue until someone approves the agent's plan; its blog says that setting is off by default (17 November 2026). Since 19 November 2026, Lovable keeps working while you answer its questions, but waits for your answer before a step that is hard to undo, such as deleting data.

Butterneck puts the human at two of them. The person who asked (the requester) checks the change at the **preview**, on a live copy of the app. A developer decides at **ship**, and publishes it the usual way or leaves it. Butterneck itself never merges, opens a pull request, or deploys.

Most human-in-the-loop setups for coding agents put every gate in the developer's workflow: approving the plan, the commands, the diff, the merge. Those gates matter, but the person who asked for the change usually can't use them. Butterneck adds a gate they can use: they look at the result on a live copy of the app and say whether it's what they meant, before a developer spends time on the code.

## What "human in the loop" means here

"Human in the loop" gets used for a lot of things. In Butterneck it means one specific thing:

> The AI can change files in the project you connected. Only a person on your team can make that change live.

Everything else follows from that line.

- A product manager or another stakeholder types a request on a live copy of the app, or a Jira ticket labeled \`butterneck\` and assigned to a teammate whose Jira account is mapped to a computer that has the project starts the chat.
- A coding assistant running on a developer's own computer edits the connected project folder.
- The developer reads the conversation, looks at the running app, and publishes the change the way the team already does. Or leaves it.

## Where the time actually goes

The case for full automation assumes the slow part is writing the code. For most small product changes, it isn't.

Take a request like "make the button say Book a call". The edit is one line. The week goes on the messages around it:

- Which page is the button on?
- Is it this button or the one in the footer?
- A screenshot comes back. Someone finds the file. Someone sends a link to check.

Or a Jira ticket with a description, twelve comments, a spreadsheet, and three screenshots. A developer reads all of it to work out which comment is the real request before anyone opens the project.

Butterneck goes after that part. The request is made on the live app, next to the thing it is about, or it comes straight from the ticket, files included. The AI does the reading and the edit. That is the time saved.

The last step, deciding whether the change ships, takes a minute. Automating it saves very little and removes the one check that matters.

The same order runs through our workshop stories, where the owl is Bubo, Butterneck's bot: the person who asked looks first, then a developer decides. The first story is [Bubo and the change that wanted to fly](/blog/bubo-and-the-change-that-wanted-to-fly).

## Why we don't merge

### 1. The person asking is often not a developer

Butterneck is built so that a product manager, a support lead, or another stakeholder can ask for a change. That is the point. But it also means the request comes from someone who can't review a diff.

If the tool merged on its own, a non-developer's sentence would become production code with no developer ever looking at it. Nobody on a product team actually wants that, even when the AI gets it right most of the time.

### 2. "Looks right" and "is right" are different checks

The product manager checks that the button now says the right thing. The developer checks the things nobody asked about: did the change touch a shared component, did it break the mobile layout, is the copy now out of sync with the email template.

Both checks are needed. Butterneck puts the first one on [a live preview before the pull request](/blog/live-preview-before-pull-request), where the person asking can see it, and leaves the second one with the developer.

That second check is getting heavier, not lighter. In SlashData's developer survey (11,099 developers, [published 12 November 2026](https://www.slashdata.co/research/faster-code-heavier-checks)), 81% said AI reduces repetitive work but increases the need for review and validation. When the person who asked has already confirmed the first check, the developer only has the second one left. Atlassian's first [AI SDLC Index](https://www.atlassian.com/blog/company-news/introducing-the-atlassian-ai-sdlc-index) (18 November 2026), built on data from its DX platform, points the same way: across DX customers, AI-generated code went from 49% of merged code in April 2026 to 70% in October (a self-reported share, from 227 companies), and human pull request review volume grew faster in October than in previous months. In the words of Atlassian's CEO, Mike Cannon-Brookes: "Code is getting cheaper to write, but someone still has to read it, test it, and stand behind it."

### 3. Your release process already exists

Most teams already have a way to ship: a branch policy, CI, a review rule, a deploy step. A tool that merges for you has to either copy that process or go around it.

Butterneck does neither. The change sits in the project on the developer's computer. They commit, push, open a pull request, or run their deploy, the same way as any other change. Nothing about your pipeline changes.

### 4. Mistakes stay cheap

When the AI gets it wrong, and sometimes it will, the wrong change is not published; the files were edited on the connected computer. It doesn't land on a shared branch, it doesn't trigger a deploy, and nobody has to revert anything in public. You can stop a turn while it is running and roll back the file changes from that turn. If the rollback can't be completed, for example because a changed file was too large to snapshot, the chat says so.

![A product manager's request in the Butterneck chat, and the running app updating after the AI edits the project](/blog/product-chat-updates-app.gif "1280x720")

For the folder, ignore-list and undo details, see [how Butterneck runs the coding agent in a sandbox on your machine](/blog/run-ai-coding-agent-sandbox-on-your-machine).

## The guardrails around the AI

Leaving the merge to a person is the main safeguard. There are a few more, all on the developer's side:

- **The AI is kept to the folder you connected.** Its working directory is the project you pointed the bridge at, and its instructions forbid touching anything outside it. Like the \`.env\` rule, that's a guardrail, not an operating-system sandbox.
- **You can add an ignore list.** Folders or files inside the project that you list go into the AI's instructions as off limits. Like the folder rule, that's an instruction, not a hard block.
- **\`.env\` is on the ignore list.** The agent is told secret settings files are off limits. That is an instruction, not a hard block, so keep production secrets off the machine.
- **You choose who can ask.** A list of people, or anyone with the link. Someone who is not allowed can request access, and you decide.
- **Developer replies don't change files.** A developer can answer in the chat without triggering the AI.
- **Each copy is separate.** A Jira ticket gets its own copy named after the ticket, and updating the ticket later does not open a second one.

## A human in the loop can still defer

Putting a person in the loop doesn't guarantee that person decides. In a study published on 27 October 2026, Anthropic asked 50 professional analysts to do a realistic statistical analysis with Claude Code. A coin flip secretly set which option the agent leaned towards on each choice, and across four analytical choices the analysts went with the agent's lean 86% of the time ([Anthropic](https://www.anthropic.com/research/agents-judgment-calls)). It's a study of data analysts, not code reviewers, but the lesson carries: a summary from the agent is an easy thing to agree with.

So in Butterneck the check isn't the agent's account of what it did. The person who asked looks at the change themselves on a live preview of the running app, and the developer reads the diff in their own editor before anything is committed or becomes a pull request. Both are checking the actual result, not the AI's description of it.

Code review shows the same drift. A June 2026 preprint followed 400 repeat reviewers across 11,429 reviews of AI-agent pull requests in open-source projects over seven months. As they reviewed more, their approval rate rose from 30.1% to 36.8% and their inline comments fell 22% ([arXiv 2606.22721](https://arxiv.org/abs/2606.22721)). The authors read this as habituation, though they say the agents' code may also have improved over that time. A requester checking the running app is one more check that doesn't depend on a tired reviewer.

**Update, 23 November 2026: push the check upstream.** A preprint from researchers who studied code review at one large multinational software company (24 interviews and a survey of 2,590 people; [Newman, Bird, Butler and Murphy-Hill, arXiv 2611.18939](https://arxiv.org/abs/2611.18939), 13 November 2026) found that "AI-assisted authoring results in increased burden for reviewers due to challenges such as a lack of author stewardship and PR volume and size", and that using AI for review "alone is not sufficient". The reviewer's role is shifting "toward high-level concerns (e.g., design and intent)", and one of the strategies developers found most useful was "pushing review burden upstream". Having the person who asked confirm the change on a live preview is one way to do that: by the time a developer reads the diff, whether it matches the request has already been answered.

## "Isn't this just slower than auto-merge?"

For the one step at the end, yes, by a minute or two. For the whole request, no.

Compare the two flows for "make the button say Book a call":

**The usual way**

1. The product manager writes it in Slack.
2. The developer asks which page. A screenshot comes back.
3. The developer opens the project, finds the button, changes it, and sends a link to check.
4. The product manager replies. Maybe there is another round.

**With Butterneck**

1. The product manager types that sentence on the live copy of the app.
2. The AI finds the button and changes it. The preview updates.
3. The developer opens the page and decides whether it goes live.

The developer's time goes from "find, change, send, wait" to "look and decide". That is the trade we care about.

**See it before you set anything up:** [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed, before connecting a computer. On your own project, the edit runs on a developer's connected computer. Your team still decides what goes live.

## Who this is for, and who it is not for

It fits teams where:

- A product manager or stakeholder asks for many small changes to a product that is already running.
- A developer is happy to review and publish, but tired of being the message carrier.
- The project lives on a computer the team controls.
- Product managers, designers or support leads want to ask for changes on the app itself, next to the screen they mean.

It is not a fit if:

- You want the AI to open pull requests or merge automatically.
- There is no local project folder, for example a team that works only in a cloud IDE.
- You are looking for a replacement for developers. Butterneck assumes there is one, and that they decide.

## What it runs on

Butterneck does not ship its own model. It uses the coding assistant the developer already has signed in on the computer your team connects: Cursor, Claude Code, or Antigravity. The computer needs Node.js 22 or newer. The developer installs a small connector, points it at the project, and starts the app. Everyone else opens the live copy.

If you want the details of the sharing side, read [Share your local app with stakeholders without deploying it](/blog/share-local-app-without-deploying).

For the architecture behind this, layer by layer, read [Ask freely, ship deliberately: an architecture for human-in-the-loop AI product changes](/blog/human-in-the-loop-architecture-for-ai-product-changes).

Why ownership matters for AI-written changes, with LinearB's 2026 data on AI PR merge rates and pickup times: [AI pull requests need an owner](/blog/ai-prs-need-an-owner).

## FAQ

### What is human-in-the-loop AI coding?

An AI coding agent proposes and makes changes, and a person approves the steps that matter (the plan, risky actions, the result, the release) before anything reaches users.

### Where does Butterneck put the human?

At two points. The person who asked checks the change on a live preview of the running app. A developer decides whether it ships, and ships it the team's usual way.

### What does a human-in-the-loop feature-request loop look like on a small team?

Roma, a three-person startup, shared one on 25 November 2026. User requests go to their agents, and "Our agents do the work. We make the calls." In the video with that post, a coding agent turns a user's request into a plan, a founder approves the plan, the agent builds the change and deploys it to staging, and the founders click through it themselves before approving it for production. "When a user asked for Granola in the morning, it was live the same day" ([Jan Senderek on X, 25 November 2026](https://x.com/jans/status/2125620087818473610)). Both checks in that loop are made by the founders who own the code. Butterneck is for teams where the person asking isn't a developer: they check the change on a live preview of the running app, and a developer decides whether it ships and ships it the team's usual way. Butterneck itself never opens a pull request, merges or deploys.

### Does Butterneck open pull requests or merge?

No. It never opens a pull request, never merges and never deploys. The AI edits files in the connected project on a developer's computer; the developer decides whether to commit, open a PR, or throw the change away.

### Should an AI coding agent merge its own pull request?

For most product changes, no. Since 28 October 2026, GitHub's Agent Merge can watch a pull request, fix failing checks and merge conflicts, and, combined with auto-merge, let GitHub merge it as soon as all requirements are met. That works when a person has already decided the change is wanted and branch protection requires a human review. Butterneck puts that decision earlier: the person who asked checks the change on a live preview, and a developer decides whether it becomes a commit or a pull request at all. Butterneck itself never merges. On 17 November 2026, GitHub brought the same option to Azure DevOps repositories in the GitHub Copilot app (public preview): you can "turn on agent merge to let an agent fix CI failures and complete the pull request once your Azure DevOps checks and policies pass" ([GitHub Changelog, 17 November 2026](https://github.blog/changelog/2026-11-17-github-copilot-app-microsoft-ignite-releases/)). After you enable it for that pull request, GitHub's docs say "the agent can complete it without a separate confirmation" ([GitHub Docs](https://docs.github.com/en/copilot/how-tos/github-copilot-app/manage-azure-devops-work)).

### Is there an AI coding agent that waits for my approval before it merges?

Many cloud coding agents stop at a pull request and leave the merge to a reviewer and your branch rules. Butterneck stops earlier. It never opens a pull request, merges or deploys. The AI edits the project on the developer's computer, the person who asked checks the result on a live preview, and the developer decides whether it becomes a commit or a pull request at all.

### Will the AI start changes nobody asked for?

No. In Butterneck the AI only works when a person asks: a message in the chat beside the live preview, or a Jira ticket labeled butterneck and assigned to a teammate whose Jira account is mapped to a computer that has the project. A developer's reply in the same chat doesn't start it. Each request edits files on the developer's connected computer and stops there: the person who asked checks the result on the preview, and a developer decides what ships. Butterneck doesn't commit, push, open a pull request, merge or deploy. If your team also runs an agent that opens pull requests on its own, give each of those pull requests an owner too; see [why AI pull requests need an owner](/blog/ai-prs-need-an-owner).

### How is this different from a merge gate for agent pull requests?

A merge gate stops an agent's pull request at the end. Anthropic's [Agent Approval Check](https://github.com/anthropics/claude-code-action/blob/main/agent-approval-check/README.md), for example, is a GitHub Action that requires a set number of human approvals on any pull request with commits authored by an AI agent. Gates like that work in the developer's workflow, once the code is already a pull request. Butterneck adds a check before that, for the person who asked: they look at the change on a live preview, then a developer decides whether it becomes a commit or a pull request at all. If the developer does open a pull request, your existing merge gates and branch rules still apply.

### Can a non-developer approve a change on their own?

They can confirm it looks right on the preview, but they can't ship it. Only a developer on your team can make the change live.

### Does every AI change need the same human checks?

No. Code review can scale with what the change touches. Copy, labels and button text can get code review as light as your team already allows for copy, once the person who asked has accepted the change on the preview. Sign-in and permissions, billing, data models and migrations should start with an engineer, not with the AI. Our [AI change request policy template](/blog/ai-change-request-policy-template) has a review tier for each kind of change that you can copy and adjust. The first check is the same for every change: the person who asked looks at it on a live preview, and a developer still decides what ships.

### How should a developer review a change a product manager asked an AI coding agent to make?

Start from the request, not the code. Read what the person asked for and the conversation, and check they have already accepted the result on the live preview. Then read the diff in your own editor: it should touch only what the request needed; check shared components, translations, tests and emails that reuse the same text; run your tests, lint and build; and treat anything near secrets, sign-in, billing or data as a normal engineering change. If it's right, commit it and ship it your usual way. If not, discard it, or ask for another change on the same request. Butterneck doesn't commit, push or open a pull request, so nothing is committed or becomes a pull request until you do it. A fuller checklist is in [AI change requests for product teams](/blog/ai-change-requests-for-product-teams).

## Try it

Starter is free for one developer and one person who asks for changes. Pro is USD 9 a month, then USD 2 per GB after 5 GB, with 20% off annual billing. See [pricing](/pricing), or [the FAQ](/#faq) for who publishes and where file changes happen. A workspace owner on Starter can also try Pro free for one month. For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers).

Let them ask. You decide what goes live.
`,
};
