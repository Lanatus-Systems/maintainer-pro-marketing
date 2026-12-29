import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "how-pms-can-change-a-live-app-without-waiting-on-engineering",
  title: "Small changes stuck in the backlog? How PMs can change a live app without waiting on engineering",
  seoTitle: "How PMs make AI change requests on a live app",
  description:
    "AI change requests for product managers: ask for small UI changes on a live preview without waiting for engineers. A developer still decides what ships.",
  date: "2026-10-27",
  updated: "2026-12-15",
  author: "The Butterneck team",
  tags: ["product managers", "let PMs change a live app", "small changes backlog", "AI coding agents", "workflow", "UI papercuts", "no local dev setup"],
  cover: {
    src: "/blog/cover-how-pms-can-change-a-live-app.png",
    alt: "Butterneck blog cover: Let PMs change a live app. They ask in chat, the developer's AI builds it, and you publish",
    width: 1280,
    height: 720,
  },
  body: `
A product manager spots a problem on the live app. The button label is wrong. The empty state says nothing useful. A form asks for a field nobody needs. The fix is small. Getting it done is not.

Most teams have a list of these paper cuts: wrong labels, unclear empty states, a field in the wrong order. Each one is too small to fight for in sprint planning, so the list grows.

This post is about how a PM can change a live app without waiting on engineering, and without engineering losing control of what ships.

> **Changing a live app as a PM, in short:** Small changes wait because of the relay around them (tickets, screenshots, sprints, staging deploys), not because of the code. With Butterneck, the PM asks in a chat on a live copy of the app, a coding agent the developer already uses edits the files on a developer's connected computer, and the PM sees the change on the same screen. Butterneck does not commit, push or open a pull request; a developer decides first what ships, and Butterneck never merges or deploys.

## Why small product changes sit in the backlog (it isn't the code)

The change usually takes a developer a few minutes. The wait comes from everything around it:

- Writing a ticket that explains which page, which state, which button.
- Adding a screenshot, then a second one because the first was the wrong screen.
- Waiting for the ticket to reach the top of a sprint.
- A developer asks a clarifying question. You answer a day later.
- A staging deploy so you can check it. You find one more thing.

None of that is coding. It is relay. We wrote about this in [human-in-the-loop AI coding](/blog/human-in-the-loop-ai-coding): the change is small, the back-and-forth is what takes the week. For one week of that relay told as a story (three questions, a cropped screenshot, and the real request eleven messages down a thread), read [The week between the sentence and the project](/blog/the-week-between-the-sentence-and-the-project).

That story is part of our workshop series, told with Bubo, Butterneck's bot. The series starts with [Bubo and the change that wanted to fly](/blog/bubo-and-the-change-that-wanted-to-fly).

One designer counted it. At Fig, Qinglan Zheng found "more than 10 small improvements were sitting blocked, none of them contentious, all of them stuck in the same handoff chain": copy tweaks, spacing fixes, a reordered form field. After a two-week pilot with one engineer, the team reports small UI fixes going from weeks to days, with every change still passing engineering review. Her summary: the pilot "removed the parts of the process that existed only to translate intent from one person to another. Review stayed." ([From weeks to days: building a design-in-code workflow at Fig](https://www.qinglandesign.com/design-in-code.html), Qinglan Zheng, 2026)

A consultancy saw the same thing on its own website. At Mechanical Rock, a small website change used to start with someone in marketing spotting a wrong label and mentioning it in Slack; it went on a list, and a week later someone remembered. "The fix itself took ten minutes. The waiting took the rest." Their answer was a Slack bot that files a GitHub issue and has a coding agent open a pull request, which an engineer reviews before anything merges. ([From Slack Message to Pull Request: Agentic Delivery Is a Guardrails Problem](https://www.mechanicalrock.io/blog/slack-message-to-pull-request-agentic-delivery-guardrails), Dik Rana, Mechanical Rock, November 2026)

Paper cuts also lose every prioritisation call. Next to a feature or a bug, "rename this button" never looks urgent, so it waits behind work that does. Nobody decided the fix wasn't worth doing. It was just never worth a developer's context switch. That is the gap [AI change requests for product teams](/blog/ai-change-requests-for-product-teams) are meant to close: the person who spotted the problem asks for it directly, and a developer only steps in to decide.

There is a second wait after the ticket is written. We collected the 2026 figures in [The AI PR review bottleneck](/blog/ai-prs-need-an-owner).

## What "without waiting on engineering" should mean

It should not mean PMs pushing to production. Most engineering leads will say no to that, and they are right to. Code review, tests, and release steps exist for a reason.

What a PM actually needs is narrower:

- To describe the change on the screen where they see it.
- To see the result quickly, on the real app, not a mockup.
- To iterate ("a bit shorter", "no, the other button") without a new ticket each time.
- To hand a finished, visible change to a developer who decides whether it goes live.

That removes the waiting from the PM's side while keeping the decision with engineering.

## The options teams use today

### Tickets and screenshots

The default. Works, but every round trip costs a day. The developer still has to find the page and guess the intent.

### Give the PM a no-code tool

Fine for marketing pages built in a CMS. Not useful when the change is in the product's own code. Which kinds of tool fit which job is covered in the FAQ of [can product managers change the app without engineering?](/blog/let-product-managers-change-the-app-without-engineering).

### Give the PM an AI coding tool

Some PMs install Grok Build or Claude Code and edit the repo. This can work for technical PMs, but it means a local dev setup, git, and a PM opening pull requests. Many teams do not want that. If you want PMs to use your team's Claude Code or Grok Build without a terminal, see [Claude Code for product managers](/blog/claude-code-for-product-managers). We compare the main options, from prototype tools to ticket-to-PR agents, in [AI tools that let non-developers change an existing web app](/blog/tools-for-non-developers-to-change-an-existing-app).

### Let the PM ask on a live copy

The PM asks for the change in a chat on a running copy of the app. A coding agent makes the edit. The preview updates. Butterneck does not commit, push or open a pull request; a developer reviews first and decides what ships. This is the approach Butterneck takes. Why the requester's check comes before any PR is covered in [live preview before the pull request](/blog/live-preview-before-pull-request).

## How it works: make changes to your live app with AI, and a developer decides

![The live app with the Butterneck chat open next to it](/blog/product-app-with-chat.png "1280x720")

1. A developer connects a project folder on their own computer to Butterneck through a small bridge app. The bridge starts the app and gets a public share link for it.
2. The PM opens the link. They see the live app with a chat beside it.
3. The PM types the change: "Make the button say Book a call."
4. A coding agent the developer already uses (Grok Build, Claude Code, or Antigravity) edits the files in that folder. The app hot-reloads and the PM sees the change on the same screen.
5. The PM keeps going until it is right. If a turn goes wrong, it can be stopped and its file changes usually rolled back.
6. The developer reads the conversation, checks the diff in their own tools, and publishes it the usual way. Or discards it.

Butterneck never merges, never opens a pull request, and never deploys. A developer decides what goes live.

The share link needs no VPN or staging deploy, and viewers do not need an account. The developer chooses who can send requests: a named list, or anyone with the link. A developer can reply in the chat without starting the agent: the reply is saved and changes no files, though it can be included as context on the requester's next turn. More detail in [how to share a local app without deploying](/blog/share-local-app-without-deploying).

**See it before you set anything up:** [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed, before connecting a computer. On your own project, the edit runs on a developer's connected computer. Your team still decides what goes live.

## What engineering keeps control of

This is the part to show your CTO.

- **The folder.** The agent works in one folder the developer chooses. That can be a git worktree, so in-flight requests do not touch the main checkout.
- **The ignore list.** \`.env\` files and any globs the team adds are put in the agent's instructions as off-limits. That is a guardrail, not an enforced block, so keep production secrets off the machine that runs the bridge.
- **The release.** Nothing is committed, pushed, or deployed by Butterneck.
- **The agent account.** The coding CLI runs under the plan it is signed in with and that provider's terms; use a team or API plan that allows use on your team's behalf. The CLI sends code context to that provider, as it does in normal use. Chat messages and preview traffic go through Butterneck's server.

For the full picture, read [how Butterneck runs an AI coding agent in a sandbox on your machine](/blog/run-ai-coding-agent-sandbox-on-your-machine).

## What a PM should still not do alone

Being clear about limits helps adoption.

- Changes to pricing logic, permissions, or data models need an engineer's eyes, even if the preview looks right. "Looks right" and "is right" are different checks.
- Big features need design and scoping. A live-copy chat is for small, visible changes.
- The developer still reviews every change. The requester sees the change on the preview in the same session, and the developer reviews it with the intent already written down in the conversation.

To write these limits down for your team, use our [policy template for non-engineers requesting changes with AI](/blog/ai-change-request-policy-template).

## A simple way to start clearing the small-change backlog

- Pick one app and one developer.
- Agree on the kind of changes PMs can request: copy, layout, small UI fixes.
- Share the link with one PM for a week. If you need sign-off first, our [4-week pilot proposal](/blog/pm-change-request-pilot-proposal) is written to send to an engineering lead.
- Give that PM a simple format for requests: where, what it says now, what you want, what must not change, and how you'll check it. Our [change request template for AI coding agents](/blog/how-to-write-a-change-request-for-ai) has examples.
- Pick the paper cuts first: the small copy and UI fixes that have sat in the backlog longest.
- Count how many requests went from ask to reviewed change the same day.

## FAQ

### Why do small product changes sit in the backlog?

Usually not because the code is hard. The time goes into the relay around it: writing the ticket, finding the right screenshot, waiting for a sprint, answering a clarifying question, checking a staging deploy. Small fixes also lose prioritisation calls to features and bugs, so they wait.

### How do you clear a backlog of UI papercuts (small copy and UI changes)?

UI papercuts are the small copy, layout and visual fixes everyone agrees on and nobody schedules. Put those tickets in one list, close the stale ones, and write each remaining one as "where, what it says now, what it should say". Then take them out of the sprint queue: the person who raised each one asks for it on a live copy of the app and checks the result there, and a developer reviews the finished changes and decides what ships. Keep pricing logic, permissions and data-model changes in the normal engineering flow.

Some teams run papercut programs as a standing habit. At Linear, engineers bring small quality fixes to a Wednesday team meeting, a ritual called Quality Wednesdays; "Many of these quality fixes take 30 minutes or less", and the team has logged "more than 1,000 small acts of polish" ([Quality Wednesdays](https://linear.app/now/quality-wednesdays), Tuomas Artman, 13 August 2025). WorkOS runs a similar program it calls UI Nits: "It took us five months to close our first hundred nits. Now we close almost a hundred a month." It says agents moved its people "to the two places where judgment actually matters: deciding what's worth fixing and caring whether the fix is right" ([Building an autonomous UI quality program](https://workos.com/blog/autonomous-ui-quality-program), WorkOS, 27 July 2026). In Butterneck, both of those calls stay with people: the person who raised the papercut checks the fix on a live preview, and a developer decides whether it ships.

Pendo's design system team did the same thing this quarter and "shipped ten fixes in two weeks". A designer who was also acting as PM made the "Small copy changes, spacing issues, inconsistent states" herself in Grok Build (formerly Cursor), while two engineers took "the medium and complex fixes, like component changes and performance improvements" ([How Pendo's design team uses AI to fix the 'little big things'](https://www.pendo.io/pendo-blog/how-pendos-design-team-uses-ai-to-fix-the-little-big-things/), Holly Reynolds, 16 November 2026).

### Can a PM change a live app without engineering?

A PM can make the change happen and see it on a live copy without waiting. A developer still reviews it and decides whether it ships. That is deliberate. For what "without engineering" can and can't mean, with examples from PMs who have done it, see [can product managers change the app without engineering?](/blog/let-product-managers-change-the-app-without-engineering).

### Can designers use this for small visual fixes, not only PMs?

Yes. Anyone the developer lets send requests can use it: a designer, a support lead or a PM. A designer opens the same share link, goes to the screen with the problem, and types the fix, for example "add more space above the Save button" or "use the smaller heading style on this card". Each message carries the page address and route they have open, and they can attach up to five screenshots or files, so a screenshot with the problem circled works well. Name the element by its visible text, as in our [change request template](/blog/how-to-write-a-change-request-for-ai). The preview reloads with the change, the designer checks it there, and a developer reviews it and decides what ships. For the designer's side, from a fix on the preview to the pull request a developer opens, see [how non-engineers can ship frontend changes as pull requests](/blog/how-non-engineers-can-ship-frontend-changes-as-pull-requests).

### Does the PM need a local dev setup, git or Docker?

No. Nothing is installed on the PM's side: no git, no Docker, no coding agent. The PM opens a share link in the browser, and signs in to Butterneck unless the developer has turned on "Anyone with the link". The developer's connected computer runs the app and the coding agent: it needs Node.js 22 or newer and Grok Build, Claude Code or Antigravity already signed in.

### Does this change the production app directly?

No. The agent edits a copy in a folder on the developer's machine. Production changes only when the developer publishes.

### What if the AI gets it wrong?

Ask again in the chat, or stop the turn and its file changes are usually rolled back (if not, the chat says so). The developer can also just discard the change.

### Can a PM fix a typo or change button text without filing an engineering ticket?

Yes, for the small ones: a typo, button text, a label, a hint on a form, spacing, an empty state. With Butterneck the PM types the change in the chat on a live preview of the app, the AI coding agent the developer already uses (Grok Build, Claude Code or Antigravity) makes it on a developer's connected computer, and the PM checks the result on screen and keeps refining in the same chat. No ticket is needed to start, though teams that track work in Jira can start the same request from a labeled ticket instead. A developer then reads the conversation and the diff and decides whether it ships. The fix never goes straight to production. Production changes only when the developer publishes. Butterneck doesn't commit, push, open a pull request, merge or deploy, so skipping the ticket never means skipping the developer.

### Can requests come from Jira instead of chat?

Yes. Add the label \`butterneck\` to a ticket and assign it to a teammate whose Jira account is mapped to a computer that has the project. A preview link is posted back on the ticket. See [Jira ticket to pull request with AI](/blog/jira-ticket-to-pr-with-ai).

### Can requests come from Slack?

Not from Slack itself: Butterneck has no Slack integration today. What teams do instead is paste the preview's share link into the Slack thread where the ask came up. Teammates open the running app in a browser, without an account, and the people the developer allows to send requests type the change in the chat next to the screen they mean, then check it on that same preview. A developer still reads the conversation and the diff and decides what ships; Butterneck doesn't commit, push, open a pull request, merge or deploy.

### Why not use a tool that opens the pull request for you?

Butterneck runs on a developer's computer, where the project already runs, so there is no new cloud environment to set up and no need to copy secrets into a hosted machine. The person who asked sees the change on a live preview, and a developer decides what happens next. Butterneck itself never opens a pull request, merges or deploys. A tool that opens pull requests can suit teams who want a PR as the hand-off. Butterneck suits teams who want a developer to decide before anything becomes a PR.

## Try it

[Book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9) and bring a real change your team has been waiting on. Or check [pricing](/pricing): Starter is free, with 100 MB of preview traffic a month, and a workspace owner on Starter can try Pro free for one month. Learn more at [butterneck.com](/).
`,
};
