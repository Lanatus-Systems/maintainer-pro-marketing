import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "claude-code-for-product-managers",
  title: "Claude Code for product managers: use your team's Claude Code or Grok Build without a terminal",
  seoTitle: "Claude Code for product managers, without the terminal",
  description:
    "Use your team's Claude Code or Grok Build with no terminal or repo: ask on a live preview, the developer's agent edits, and a developer decides what ships.",
  date: "2026-10-28",
  updated: "2026-11-30",
  author: "The Butterneck team",
  tags: ["Claude Code for product managers", "Grok Build for PMs", "AI for product managers", "AI change requests", "product teams", "AI coding agent for product managers", "Claude Code for designers", "IDE for product managers"],
  cover: {
    src: "/blog/cover-claude-code-for-product-managers.png",
    alt: "Butterneck blog cover: An AI coding agent, for product managers — Use your team's coding agent without a terminal.",
    width: 1200,
    height: 630,
  },
  body: `
Search for "Claude Code for product managers" or "Grok Build for PMs" (formerly "Cursor for PMs") and most guides start with product work: turning ideas into specs, building clickable prototypes, analyzing data and pulling in Jira or Linear issues. When they get to changing the product itself, the advice is similar: get Claude Code or Grok Build (Claude Code now also runs in a desktop app and on the web at claude.ai/code, so a terminal is optional), connect the repo, work on a branch, and open a pull request for an engineer to review. For some product managers that is the right move. For many product teams it is not, and there is another way to get the same coding assistant working on a PM's request. This guide covers both: when a product manager should run Claude Code themselves, and when it is simpler to ask for the change on a live preview and let a developer's Claude Code do the edit.

This post covers both. We make Butterneck, which takes the second route, so we are not neutral. We have tried to be clear about when a PM should just run Claude Code themselves.

> **Claude Code for product managers, in short:** A PM can run Claude Code or Grok Build themselves, which means repo access, a paid AI seat, usually a local setup, and opening pull requests. The other way: the PM asks in plain words on a live preview, and the Claude Code, Grok Build or Antigravity CLI already signed in on the developer's computer makes the change. Butterneck does not commit, push or open a pull request; a developer decides first what ships, and Butterneck never merges or deploys.

## The usual advice: give the PM their own coding assistant

The typical guide goes like this. The PM gets access to the repository, sets up Claude Code (in a terminal, an IDE, the desktop app or the web) or Grok Build, runs the project, asks the assistant for a change, and then commits it and opens a pull request for a developer to review.

That works. The desktop app and the web version remove the terminal, but not the rest: the assistant still edits a copy of the code, and while the desktop app can start the dev server and show the app in its Browser pane, a local session still needs the project set up on the PM's own computer to run. With a local setup, the PM also owns the development environment: dependencies, environment variables, a dev server, branches, merge conflicts. The developer still reviews the change, but now reviews a pull request from someone who may not be able to answer questions about the diff. We looked at that trade-off in more depth in [should product managers ship code?](/blog/should-product-managers-ship-code).

Grok Build's own [page for product managers](https://cursor.com/for/product-managers) describes this path well: PMs prototype features and ship small changes directly, starting with Cloud Agents. It works when the PM wants to drive the agent themselves. If the PM would rather ask in plain words on the running app and leave the agent, the diff and the release to a developer, that is the other way below. With Butterneck the developer's own Grok Build (formerly Cursor), Claude Code or Antigravity does the edit on a developer's connected computer.

## The other way: an AI coding agent for product managers that runs on the developer's computer

Your team probably already has a coding assistant signed in on a developer's computer. Butterneck lets the rest of the product team use it, without a terminal and without a copy of the repo.

- A developer connects a computer that already has the project and a coding CLI signed in: Claude Code (\`claude\`), Grok Build's CLI (\`agent\`), or Antigravity (\`agy\`).
- The app runs on that computer's dev server, and Butterneck gives it a share link. Preview traffic is relayed through Butterneck, so nobody needs a VPN, a deploy, or localhost access.
- The PM opens the link, sees the running app, and types the request into a chat next to the screen they mean. Or someone adds the label \`butterneck\` to a Jira ticket and assigns it. See the [Jira integration](/integrations/jira).
- The CLI on the developer's computer edits the connected project. The preview updates on the same link.
- A developer reads the conversation, checks the change, and publishes it the way the team already does. Or throws it away.

Butterneck never opens a pull request, never merges, and never deploys. A developer decides what goes live. What the PM sees, step by step: [Butterneck for product managers](/product-managers).

## How it works

1. A developer installs the Butterneck connector on a computer with Node.js 22 or newer, a signed-in coding CLI, and the project folder.
2. They point it at the project and start the app. Butterneck creates a live preview with a share link.
3. They choose who can send requests: a list of people, or anyone with the link. People who only look need no account.
4. The PM opens the link and asks for the change in plain words, on the page it is about.
5. The coding CLI makes the edit in that folder, and the PM checks it on the preview. If it is wrong, the turn can be stopped and its file changes are usually rolled back (if not, the chat says so).
6. A developer reviews the result and ships it through the normal process: commit, pull request, CI, deploy.

## PM runs Claude Code or Grok Build vs PM asks on a preview

| | PM runs Claude Code or Grok Build | PM asks on a Butterneck preview |
|---|---|---|
| What the PM needs | Repo access, a paid AI seat, and usually a local setup (the desktop app or claude.ai/code removes the terminal, not the repo) | A browser and the share link |
| Whose AI subscription | A seat for the PM | The CLI signed in on the connected computer (under its plan's terms) |
| Where the change is checked | The PM's own local app | A live preview of the developer's running dev server |
| What comes out | A pull request from the PM | Edited files on the developer's computer; the developer opens the PR |
| Who decides what ships | A developer reviewing the PR | A developer reviewing the change and the conversation |
| Good for | PMs who want to build and own changes | Small changes on a product that already runs |

## When PMs should just use Claude Code themselves

Be honest about your team. Giving the PM their own coding assistant is often the better call when:

- The PM is comfortable with git and a coding assistant (terminal, desktop app or web), and wants to learn the codebase.
- They are prototyping something new, not changing a live product.
- The work is in a separate repo, a script, or an internal tool that no developer needs to approve.
- Your team already has a review process for PM-authored pull requests, and it works.
- No developer computer can stay on to run the project and the preview.

In those cases, a PM with their own Claude Code or Grok Build seat is simpler than routing requests through someone else's setup.

It works best when engineering treats the PM's setup as a product of its own. Needl.ai, for example, describes PMs working in its production codebase with Claude Code, using reusable skills its engineers built to enforce authentication, the design system and deployment ([The Repo Is the New PRD](https://vikramsrinivasan.substack.com/p/the-repo-is-the-new-prd), April 2026).

## What to know before you try this

- **Your AI provider's terms apply.** The coding CLI sends code context to its own provider, under that provider's terms. Butterneck does not run its own model.
- **Not everything stays on the computer.** Files are edited on the connected computer, but chat messages and preview traffic go through Butterneck.
- **\`.env\` is a guardrail, not a hard block.** Secret settings files are on an ignore list the AI is told to stay out of. That is an instruction, so keep production secrets off that computer.
- **The AI stays in the folder you connected,** and you can add ignore rules for paths it should not touch.
- **The computer has to be on** for the preview to load and for work to start. Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug.

If your team needs written rules for who can ask the AI for what, start from our [AI change request policy template](/blog/ai-change-request-policy-template). For why we keep a developer at the last step, read [human-in-the-loop AI coding](/blog/human-in-the-loop-ai-coding).

## What it costs

Starter is free, with 100 MB of preview traffic a month. Pro is USD 9 a month, then USD 2 per GB after 5 GB, billed monthly, with 20% off annual billing. People who only open a share link to look do not need an account. You keep paying for your own coding assistant subscription, on a plan that allows use on your team's behalf (see the note on plans and terms below). A workspace owner on Starter can also start a one-month Pro trial from the Billing page, once per workspace. Details on [pricing](/pricing).

## FAQ

### Can product managers use Claude Code without a terminal?

Yes. Claude Code also runs in Anthropic's desktop app and in the browser at claude.ai/code, so a PM doesn't strictly need a terminal. They still need a paid Claude plan, access to the repository, and usually a way to run the app to check the change. With Butterneck the PM needs none of those: they type the request in a chat on a live preview, and Claude Code runs on a developer's computer where it is already signed in.

### Does a product manager need repository access to use Claude Code or Grok Build?

To run it themselves, yes. Claude Code and Grok Build work on code the PM can reach: a local clone, or, for Grok Build's Cloud Agents, only repositories the PM's own Git account can already reach ([Grok Build's security docs](https://cursor.com/docs/cloud-agent/security)). With Butterneck the PM doesn't need repository access. They open a share link to the app running on a developer's computer and type the request, and the Claude Code, Grok Build or Antigravity CLI signed in there edits the project. The developer chooses who can send requests, and a developer decides what ships.

### What does "Grok Build for product managers" mean if the PM has no repo access?

Grok Build's own [page for product managers](https://cursor.com/for/product-managers) describes PMs prototyping and shipping small changes themselves, starting with Cloud Agents. Those agents connect to the PM's repositories, and you can ask questions and kick off tasks from Slack. If the PM has no repository access or Grok Build seat, the other path is to ask on a Butterneck live preview: Grok Build's CLI (\`agent\`), signed in on the developer's connected computer, makes the edit, the PM checks the preview, and a developer decides what ships.

### Can't a developer just share their Claude Code session with the PM instead?

They can, and for pairing with another developer that often works well. A shared session shows the other person the agent's chat, commands and diffs, and the host usually approves what runs. Butterneck is built for the person who doesn't read those: the PM opens a share link to the running app, types the change in a chat next to the screen they mean, and checks the result on that same preview. They never see a terminal or the code. The developer chooses who can send requests on each copy, either chosen people or anyone with the link. Requests don't stop for a prompt on every tool call: the coding CLI runs with its interactive permission prompts skipped, and the workspace is snapshotted before each turn so a stopped turn can usually be rolled back. Butterneck does not commit, push, open a pull request, merge or deploy, so a developer still reviews and publishes the change the usual way.

### Does each PM need their own Claude Code or Grok Build subscription?

They don't run or sign in to a coding tool themselves. Requests from the live preview run on the coding CLI already signed in on the developer's connected computer (Claude Code, Grok Build's agent CLI, or Antigravity), so check that its plan allows use on your team's behalf; whether that means extra seats with your AI vendor depends on its terms (see the note below). On Pro, people who send requests are included in the workspace price; Starter is free, with 100 MB of preview traffic a month.

**A note on plans and terms.** Butterneck runs requests through the AI coding tool your developer is already signed into, so that tool's terms apply. The signed-in plan must allow use on your team's behalf. Personal and consumer plans (Claude Pro or Max, Grok Build's individual plans, personal Google AI plans) may not. Anthropic's consumer terms, for example, say you "may not make your Account available to anyone else," and Claude Code's docs say Pro and Max limits "assume ordinary, individual usage." Team, Business or Enterprise plans, where each person has a seat, or an organization API key (Anthropic Console, Gemini API / Vertex AI) are the safer fit. Check your plan's terms or ask your vendor. This is not legal advice.

### Does Butterneck open pull requests for the PM's change?

No. It edits files in the connected project and stops. A developer decides whether to commit it, open a pull request, or discard it. Butterneck never merges and never deploys.

### Can product managers use Google Antigravity this way?

Yes. Google's [Antigravity for product management](https://antigravity.google/use-cases/product-management/) page covers a PM running Antigravity themselves, for example to draft PRDs grounded in the codebase or put together prototypes. Since 9 November 2026, the Antigravity app also has a Knowledge Work layout that hides Git branch pickers and inline code diffs and moves the terminal under Advanced Settings ([Google Antigravity blog](https://antigravity.google/blog/antigravity-for-knowledge-work/)). The PM still installs Antigravity and works directly in the project folders. With Butterneck the PM doesn't open Antigravity at all: a developer connects a computer that has the project and the Antigravity CLI (\`agy\`) signed in, the PM types the change in a chat on a live preview of the existing app, and Antigravity makes the edit on that computer. The plan note above applies to Antigravity too. Butterneck does not commit, push or open a pull request, and a developer decides what ships.

### Is there an AI coding agent for product managers that works on our existing codebase?

Yes. Butterneck is one option for a team that already has a web app. A developer connects a computer that already runs the product and has Claude Code, Grok Build or Antigravity signed in. The product manager opens a live preview of the existing app, types the change in a chat, and checks the result on that preview. The agent edits the real project on the developer's computer. Butterneck does not commit, push or open a pull request: a developer decides first what ships, and Butterneck never merges or deploys. Tools such as Alloy and Plusma instead connect your GitHub repository, run the change in a hosted preview and open a pull request. Clogless did the same, as its site described it until 21 November 2026; its site now describes a different product. A third kind is a desktop app the PM installs, which runs the product and a coding agent on the PM's own laptop and usually needs tools such as git, Docker or Claude Code set up there first. With Butterneck the PM installs nothing; the app and the agent run on the developer's connected computer.

### Where are files edited, and what leaves the computer?

The files are edited on the connected computer. But the coding CLI sends code context to its AI provider under that provider's terms, and chat and preview traffic are relayed through Butterneck.

### Is there a free plan?

Yes. Starter is free, with 100 MB of preview traffic a month.

### Can designers use Claude Code this way too?

Yes. A designer can type a copy, spacing, color or layout change in the chat on the live preview and check it on the screen they mean, without setting up Claude Code or the repository. Claude Code still runs on the developer's connected computer, and the developer still decides what ships. People who send requests are included on Pro; people who only open the share link to look don't need an account. More in [how designers and PMs can ship frontend changes](/blog/how-non-engineers-can-ship-frontend-changes-as-pull-requests).

### Does this work with OpenAI Codex?

Not today. The connector runs Claude Code (\`claude\`), Grok Build's CLI (\`agent\`) or Antigravity (\`agy\`), signed in on the developer's connected computer. If your team only uses Codex, Butterneck isn't a fit for now.

## Try it

If your PMs keep asking for small changes that sit in the backlog, [book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9) and we will run a real request on a live copy. Or see [pricing](/pricing) and start on the free Starter plan. Or try an example change on the [sample shop](https://app.butterneck.com/trial), no account needed.
`,
};
