import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "tools-for-non-developers-to-change-an-existing-app",
  title: "AI tools that let non-developers change an existing web app (2026)",
  seoTitle: "Change an existing app with AI: 40 tools compared",
  description:
    "40 AI tools that let PMs, designers and other non-developers change an existing web app, compared: where the agent runs, preview or pull request, who ships.",
  date: "2026-10-28",
  updated: "2026-12-02",
  author: "The Butterneck team",
  tags: ["comparison", "AI tools", "AI change requests", "product teams", "non-developers"],
  cover: {
    src: "/blog/cover-tools-for-non-developers-to-change-an-existing-app.png",
    alt: "Butterneck blog cover: AI tools that let non-developers change an existing web app — A 2026 guide.",
    width: 1200,
    height: 630,
  },
  body: `
> **In short:** AI tools that let non-developers change an existing web app connect an AI coding agent to the code a team already runs, so a product manager or designer can ask for a change in plain words. They differ in where the agent runs, what comes back (a prototype, a pull request or a live preview) and who decides what ships. Butterneck runs the developer's own agent on a computer the team connects; the person who asked checks the change on a live preview, and no pull request exists until a developer decides.

**Jump to:** [At a glance](#at-a-glance) · [How to choose](#how-to-choose) · [The tools, one by one](#the-tools-one-by-one) · [Butterneck](#butterneck) · [FAQ](#faq)

Last checked: 29 October to 2 December 2026. Most price cells say when we read them, and each row links to the page we read; the per-tool check dates are at the end of the post. "Not on the pages we read" means we didn't find it there, not that the product lacks it.

Product managers, designers, support staff and founders increasingly want to change the app their team already runs, not build a new one. The AI tools below all work on an existing codebase, but they act at different moments: some give you a prototype, some open a pull request for you, some start after a pull request exists, and some stop before one. We make Butterneck, which is listed too; we've tried to describe every tool in its own words and say where each is the better pick.

Butterneck isn't affiliated with, endorsed by or sponsored by any other tool listed here. Product names and trademarks belong to their owners and are used only to identify the products.

## At a glance

| Tool | Who it's for (their words) | Where the work happens | What you get back | Jira | Published price |
|---|---|---|---|---|---|
| [Butterneck](https://www.butterneck.com) | Product teams: anyone who asks for a change, plus the developer who decides | The developer's agent, on a computer the team connects | A live preview the requester checks; no PR until a developer decides | Yes (label and assign a ticket) | Starter free; Pro USD 9/month plus $2/GB after 5 GB (20% off billed annually); one-month Pro trial |
| [ronda](https://useronda.com/) | People editing a web app in plain English from ChatGPT, Claude or its web editor | A copy of your app with a live preview | "Nothing reaches GitHub until you ask. ronda puts a new site online only when you ask, and never merges." ("It never pushes to your default branch and never deploys your existing app, so your branch protection and reviewers stay in charge.") | Not on the pages we read | Free $0/month; Pro $19/month ($15.83/month, $190 billed yearly); no AI markup (as of 31 December 2026, per [ronda's pricing page](https://useronda.com/pricing)) |
| [Refinar](https://refinar.ai/en/for/product-managers) | Product managers (its /for/product-managers page) | "A copy of the live app" | "Publish it or send it to engineering"; risky changes go to a developer first as a draft PR | Not on the pages we read | "From $25 a month" for 250 credits (as of Oct 29, 2026, per [Refinar's pricing page](https://refinar.ai/en/pricing)) |
| Fixdog (fix.dog domain expired as of 31 Dec 2026) | "PMs, designers, operators" (earlier site) | "Directly on their live product" (earlier site) | It "auto-generates a PR. Eng reviews and merges." (earlier site) | Not on the page we read | No public price found; fix.dog shows "Domain registration has expired." as of 31 December 2026 |
| [Frend](https://frend.one/) | Teams with an existing GitHub repository ("The AI frontend engineer that ships pull requests") | "An isolated sandbox" in its cloud, running your dev server for a live preview | A pull request on "Frend's own branch"; "You review and merge" | Not on the page we read | "Free to start, with usage limits"; no paid plans yet (as of Nov 22, 2026, per its FAQ) |
| [Clogless](https://clogless.ai/) (pivoted) | Product teams handing work to engineering (earlier product) | "A live sandbox on your real codebase", in its cloud (earlier product) | A pull request it opens with your Git provider (earlier product) | Yes (one of six ticketing tools on its earlier site) | Formerly $99/month Starter, $489/month Team (as of Oct 29, 2026). Update, 31 December 2026: since 21 November 2026, clogless.ai describes data escrow for vendors ("Your vendors need your data. They don't need to store it."), and its former ticket-to-PR and pricing pages return 404. |
| [Revyse](https://www.revyse.dev/) | "You and your team ask for it on the live site" | Your running Next.js app (an overlay in your dev server or on your live site), or a safe copy from its dashboard | A change on its own branch with a pull request and a preview; it reaches production the way the project chose, with or without a reviewer ("Your host deploys the merge; Revyse never does") | Not on the pages we read | Free (150 credits a month, 1 project, "You, plus a helper to set up"); Starter $19, Pro $49 and Business $99 a month, by credits (as of Nov 30, 2026, per [Revyse's pricing page](https://www.revyse.dev/pricing)) |
| [Revise](https://revise.build/) | People who want to edit "your existing website without writing code"; Pro is "For teams with a frontend bottleneck" | "A separate preview" in its cloud workspace, connected to GitHub, GitLab or Bitbucket | "A pull or merge request" your developer reviews and merges; it "does not automatically publish the change" | Not on the pages we read | Free one-time $0.50 AI + $0.50 workspace budget; Pro $29 per editor per month, but "Paid subscriptions and top-ups are not available yet" (as of Nov 6, 2026, per [Revise's pricing page](https://revise.build/pricing)) |
| [Plusma](https://plusma.ai/) | PMs and designers ("No terminal, no IDE") | "An instant preview environment" built from your GitHub repo | "A clean pull request… ready for your engineering team to review and merge" | Not on the page we read | No public price found |
| [Productmind](https://productmind.ai/product/produtyping-and-coding-sessions/) | Product teams; its PM page says "Hand engineering a pull request, not a ticket." | "an isolated sandbox" in Productmind's cloud, or on your own machine with the Productmind CLI, where it "orchestrates your own Claude Code or Codex agent" | "The agent opens a pull request, a change your engineers can review and merge"; "Productmind never merges a pull request on its own" | Not on the pages we read | Early: pay-as-you-go, no monthly fee; Start €49.99/user/month; Scale €99.99/user/month; 20% off yearly; usage paid from a balance you top up; prices exclude VAT (as of Nov 11, 2026, per [Productmind's pricing page](https://productmind.ai/pricing/)) |
| [Vixentio](https://vixentio.ai/) | "Many agents. One team." | A multiplayer workspace: isolated cloud sandboxes or teammates' Macs, running Claude Code, Codex or Gemini CLI in parallel; OpenCode and Hermes run in cloud sandboxes only | Named Design, Product and Technical sign-offs, then one pull request; the team merges it on GitHub or from Vixentio ("an approver (the team's owner or an editor the owner names) presses Merge pull request once the approved version's checks pass"), and a merge needs a person to approve unless the team turns that off | Not on the pages we read | Free $0 for viewers and commenters; Team $39.99 per editor seat a month (an editor seat is needed to start a task); Pro $29.99 and Max $79.99 a month; yearly 20% off; 14-day Team trial (as of 2 December 2026, per [Vixentio's pricing page](https://vixentio.ai/pricing)) |
| [Soffi](https://soffi.ai/) | "Built for product managers, designers, and engineers" | Soffi hosts "a live, isolated copy of your product for every pull request", built from your GitHub repository and running on a "data twin" of your backend | "Every change comes back as a pull request through your existing review"; "a person on your team merges every pull request" | Jira or Linear issues can be attached to a workspace (per its docs) | No public price; book a demo or try its sandbox demo app (as of Nov 25, 2026) |
| [Fei Studio](https://autonomyai.io/solutions/product-managers/) (AutonomyAI) | Product managers (its /solutions/product-managers page) | Its own app, no IDE or terminal ([compare page](https://autonomyai.io/compare/)), or from Claude Code, Grok Build (formerly Cursor) or another MCP client ([MCP announcement](https://autonomyai.io/product-updates/fei-studio-now-works-inside-claude-code-cursor-and-any-ai-agent/)); the change is "Rendered in the real app" | "A merge-ready pull request in your real codebase — your engineers approve every merge" | Pulls a Jira issue in by ID or URL as the instructions ([help article](https://help.autonomyai.io/articles/2675572398-do-you-integrate-jira-to-get-relevant-context)) | Priced "per task", not per seat ([compare page](https://autonomyai.io/compare/)); its pricing page wasn't reachable on 29 Oct 2026 |
| [Ovren](https://ovren.ai/) | "Anyone on the team describes the change. You or your developer reviews it" | "A safe copy of your project", connected through a GitHub App | "A pull request into your own product, for you or your team to review", with a live preview of frontend changes; "You or your developer merge it. Ovren never does." | Not on the page we read | Free up to 5 changes; Pro "$29 one-time" for up to 50 changes; top-up balance, no subscription (as of Oct 29, 2026, per the pricing answer on [Ovren's homepage](https://ovren.ai/)) |
| [Flex](https://www.flexenv.com/product-changes) | "Product, operations, and engineering teams" | A self-hosted runner "in infrastructure your team controls", on your connected repository (a hosted cloud option is "Coming soon") | "Isolated branches and live previews"; engineers "control the merge" | Not on the pages we read (Slack, Linear and GitHub are) | Hobby free (1 member, 3 previews); Starter $60/month (£50) and Team $240/month (£200), unlimited members; your own model keys (as of Oct 29, 2026, per [Flex's pricing page](https://www.flexenv.com/pricing)) |
| [PinAppAI](https://pinappai.com/) | Solo founders who "build with v0, Claude Code, or Cursor"; agencies collecting client feedback | Reviewers pin on the live site; the developer's own agent applies changes | Edits your agent applies, which reviewers approve or reject on a generated /changes/ page | Not on the pages we read | $0 / $9 / $15 per seat (Team, 2-seat min); reviewers free (as of Oct 29, 2026, per [PinAppAI's pricing page](https://pinappai.com/pricing/)) |
| [Handle Studio](https://gethandle.ai/studio) | Designers, design engineers, solo founders | A Mac app (macOS 13+ on Apple Silicon) with your Claude Code, Codex or Rovo Dev agent, on your local repos | "A clean commit to a remote branch for your team to review" | Not on the pages we read | Free and open source |
| [Hexby](https://hexby.ai/) (Locofy) | "Designers, PMs, and developers working on existing codebases" | A desktop app that starts your project on your own computer (React, Next.js 13+ or Angular 17+), with your Claude Code, Codex, Grok Build, Cursor, Gemini CLI or GitHub Copilot agent signed in there | A visual before-and-after review that teammates open "without installing Hexby"; once approved, a hand-off to developers that opens a GitHub pull request | Not on the pages we read | Free during beta (as of Oct 30, 2026, per [Hexby's pricing page](https://hexby.ai/pricing/)) |
| [Figma Make](https://help.figma.com/hc/en-us/articles/40775535020695-Make-in-your-local-codebase) (on your codebase, closed beta) | Designers and PMs; Figma says designers "who already have access to their company's codebase are best suited" for now | The Figma Beta desktop app for Mac, on a local repository or one cloned from GitHub; an engineer sets up each repository once | Local commits on a branch, then "a pull request for your engineering team to review" | Not on the pages we read | Closed beta, "available to try for free"; Figma says it won't consume credits during the beta (as of Oct 30, 2026, per Figma's help article and [launch post](https://www.figma.com/blog/figma-make-now-on-your-local-code/)) |
| [Layrr](https://narnia.sh/layrr/) | Developers running a local web app | A proxy in front of your local dev server, using Claude Code, Codex CLI or Gemini (via Pi) | It "commits successful edits with a [layrr] prefix" | Not on the page we read | Free, open source (MIT, per its [GitHub repo](https://github.com/narnia-sh/layrr)) |
| [PulseDev](https://pulsedev.app/) | People running a site on their own machine ("On any site you run locally") | A desktop app on your running local site ("Runs on your machine, no PulseDev cloud"), using Claude Code, Codex or Gemini | "PulseDev asks Claude Code, Codex or Gemini for a proposed diff that you review and apply in the widget." | Not on the page we read | Free for 1 project; Regular prices: Pro $12/month or $96/year (5-day free trial); Founder Lifetime $149 once for the first 200 buyers; a launch-week promo code was lowering both on Nov 11, 2026 (as of Nov 11, 2026, per the pricing section on [PulseDev's homepage](https://pulsedev.app/)) |
| [medit](https://medit.software/) | Designers, product managers, engineers, and founders (its homepage has a section for each) | An overlay inside your running app, on the machine where it runs, driving your own Claude Code, Grok Build CLI (formerly Cursor CLI) or Codex (or an API key); it opens on other devices on your network (LAN or Tailscale) | "Every change lands on its own branch with a clean commit"; with a GitHub token, it opens the pull request for you | Not on the page we read | Free for personal use; Pro adds PR automation and team access (no price on the page we read, as of Oct 30, 2026) |
| [Onlook](https://www.onlook.com/) | Designers: "a free, local-first editor where designers craft exceptional experiences in code" | A desktop app on the designer's own computer: it works on a worktree copy of your repo, runs the real app, and uses the Claude Code or Codex plan you already have | "Every change lands as a PR you can review or throw away" ([Launch HN, 19 Nov 2026](https://news.ycombinator.com/item?id=50562320)) | Not on the pages we read | Free download; Teams plan on request; open source, Apache-2.0 (as of Nov 24, 2026, per [Onlook's pricing page](https://www.onlook.com/pricing)) |
| [Modeinspect](https://modeinspect.com/) | Design engineers and product designers | Cloud design canvas connected to your codebase | "Every change opens as a normal pull request on a branch" | Not on the pages we read | Hobby $0; Pro $20/month per person (as of Oct 29, 2026, per [Modeinspect's pricing page](https://modeinspect.com/pricing)) |
| [Builder.io](https://www.builder.io/for/product-managers) | Product managers, with stakeholders commenting | Builder's visual editor and agent on your Git repo (GitHub, GitLab or Bitbucket), starting from "the Slack thread, Jira ticket, or PRD" | The change "reaches engineering as code in their own stack, so they can review, merge, and release it" | Yes, on Team ("Builder Agent in Slack and JIRA") | Free $0; Pro $24 and Team $40 per user/month billed annually (as of Oct 31, 2026, per [Builder.io's pricing page](https://www.builder.io/pricing)) |
| [Netlify Agent Runners](https://www.netlify.com/solutions/prototypes/) | Product managers, designers and developers | Netlify's cloud, on your Git repository, with Claude Code, OpenAI Codex, Google Antigravity, Meta Muse or OpenCode | A branch, a deploy preview and a pull request ("Every prompt creates a branch. Every change gets a deploy preview.") | Not on the pages we read | Included from the Free plan ($0); Personal $9/month; Pro $20/month with unlimited members; usage is credit-based (as of Nov 19, 2026, per [Netlify's pricing page](https://www.netlify.com/pricing/)) |
| [Workshop](https://docs.workshop.ai/solutions/prototyping) | PMs, designers, founders, researchers | Cloud, or Desktop with your codebase via GitHub | "A clickable prototype… with mocked data" | Not in the docs index | $0 / $20 / $50 / $200 a month (credits; as of Oct 29, 2026, per [Workshop's pricing page](https://workshop.ai/pricing)) |
| [Else](https://www.somethingelse.ai/) | Teams reviewing a PR (engineer, QA, designer, PM) | A hosted preview environment running your full stack | Edits in the preview of a PR an engineer already opened | Not on the homepage | No public price ("Start for free") |
| [Synlets](https://synlets.com/) | PMs, founders, engineering leads | Its cloud, with your repo cloned at runtime | "A reviewable pull request"; "nothing is merged without your approval" | Yes (Jira and Asana integration) | $79–$999/month (credits), no per-seat fees; free tier (as of Oct 29, 2026, per the pricing section on [Synlets' homepage](https://synlets.com/)) |
| [Inspect](https://inspect.com/) (by Ramp; early access) | Ramp's "engineering, design, and product teams" (Ramp's own use) | Ramp's cloud ("Inspect runs in the cloud") | "A visually validated and fully reviewed pull request" | Not on the pages we read (tasks come from Slack, GitHub, Linear or the web) | No public price found; early access by application (as of Oct 30, 2026, per [Ramp's launch post](https://ramp.com/blog/introducing-inspect)) |
| [Vision](https://vson.ai/) | "Technical and nontechnical teammates" building together (its pricing FAQ) | "An isolated environment" for every change, from your connected GitHub repo, in a shared live session | "Readable pull requests" an engineer reviews; approved changes ship "with one click" | Not on the pages we read | Free $0 ($20 in credits); Individual $25/month; Teams $50 per member per month, usage-based (as of Oct 30, 2026, per [its pricing page](https://vson.ai/pricing)) |
| [Remix](https://remix.one/) | Product teams ("One multiplayer canvas where humans & agents research and build, and you decide what ships") | Variants built "on your real code, safely away from production", each in its own sandbox, from your connected GitHub repo; or, before you connect it, "a high-fidelity copy" of your site from its URL. It can also be used "right from Claude Code or Codex" | The winning variant goes back to GitHub as a PR ("Send the winner back as a PR"); "Nothing touches production until you merge to GitHub" | Not on the pages we read | Free (up to 2 collaborators); Pro $29 per seat/month; Teams $99 per seat/month (as of 2 December 2026, per [its pricing page](https://remix.one/pricing)) |
| [Lightsprint](https://lightsprint.ai/) | "PMs, designers and ops" (its homepage) | "a live, shared sandbox" inside its "shared cloud workspace", on your existing codebase; agents use its included credits, or you can "Connect your existing Codex or Claude subscription, or use your own model API key to power coding-agent work." | A PR to GitHub, GitLab or Bitbucket; "engineering controls every merge" | Yes, on Pro (start a task from Linear, Jira or Slack) | Free $0 ("5 free tasks and plans weekly"); Pro $40 per seat/month, up to 20 seats (as of Oct 30, 2026, per [Lightsprint's pricing page](https://lightsprint.ai/pricing)) |
| [Sparkles](https://sparkles.dev/) | "anyone on your team" | "an isolated cloud sandbox" from your connected GitHub repo, with Claude Code, Codex or OpenCode | "a pull request your team reviews"; you can merge from its app "when everything is green" | Not on the page we read (Jira is listed among its integrations, as a tool agents can use) | 100 free credits; plans from $50/month (as of Oct 30, 2026, per [Sparkles' homepage](https://sparkles.dev/)) |
| [Alloy](https://alloy.app/cloud-agents) | Product teams ("Product managers and designers use cloud agents to propose real changes as pull requests", per its FAQ) | "Your product codebase running in the cloud", from your connected GitHub repo; you can "share a link for feedback" | A pull request you open from the session | Yes (a Jira integration is listed on every plan, per its pricing page) | Free $0 (unlimited users, $5 credits per user/month); Pro $20 per user/month (as of Oct 30, 2026, per [Alloy's pricing page](https://alloy.app/pricing)) |
| [Kosuke](https://docs.kosuke.ai/guides/change-without-code) | People on the team who don't write code ("You can change your product without writing code"), once an engineer has imported and deployed the project | Kosuke's cloud sandboxes, running "your preferred coding agent with your subscription" (Claude Code, Codex, GLM Coding Plan or Kimi Code) | A pull request: "check it in the Preview, and press Open PR"; "Your engineers review and merge the pull request as usual" | Jira is listed among its integrations (per [Your own integrations](https://docs.kosuke.ai/workspace/personal-integrations)); we didn't see how tickets start work | Starter $20/month and Pro $190/month billed monthly, each with monthly sandbox credits; priced by sandbox hours, and your own coding-agent subscription is required (as of Oct 31, 2026, per [Kosuke's pricing page](https://kosuke.ai/pricing)) |
| [Specship](https://specship.dev/) | Founders and small teams | Connected GitHub repo | Acceptance criteria, failing tests, code and "review-ready pull requests"; optional auto-merge (beta) | Planned or in beta (GitHub and ClickUp today) | "Pricing TBD" (waitlist) |
| [CoderHelm](https://coderhelm.com/) | Engineering teams on GitHub, Jira and AWS | Hosted, or in your own AWS account | A pull request on a \`coderhelm/\` branch; auto-merge off by default | Yes (label or assign) | Closed beta; bring your own Anthropic key |
| [Epicraft](https://www.epicraft.dev/) | "The PM is the user, not the developer" | From a Jira ticket assigned to its bot | A branch and a pull request; "You review the PR in GitHub, approve, merge" | Yes (assign the ticket to its bot) | No public price found |
| [CodeHerder](https://codeherder.com/for-product-teams) | Product people "whose engineers are booked on roadmap work" | Agents on a device you connect (your machine, or your AWS account), using a coding agent CLI signed in there | Its agents plan, code, review and merge; "No stage waits for a person by default" (approval gates optional) | Not on the pages we read | Free $0; Starter $19/month; Pro $49/month (concurrent agents, not seats), shown as "indicative and not yet billed"; hosted service invite-only (as of Oct 29, 2026, per [CodeHerder's pricing page](https://codeherder.com/pricing)) |

Itera is covered below and in our [Itera alternative](/blog/itera-alternative) post; we couldn't re-check its site on 29 Oct 2026, so it isn't in the table.

## The tools, one by one

### ronda

"ronda runs a copy of your app with a live preview. Ask for a feature or a fix, check it running, then ask for a pull request. Nothing reaches GitHub until you ask." It adds that "It never pushes to your default branch and never deploys your existing app, so your branch protection and reviewers stay in charge." You can use it from ChatGPT or Claude, or in its web editor with your own Anthropic key. Good pick if you want a pull request from a plain-English request on a small budget.

### Refinar

"Describe a change to your product, watch it built on a copy of the live app, then publish it or send it to engineering. No terminal or GitHub account." Risky changes go to a developer first as a draft PR. The clearest difference from Butterneck: Refinar lets the person who asked publish small changes themselves. Good pick if that is what you want.

### Fixdog

Update, 31 December 2026: fix.dog currently shows "Domain registration has expired." On its earlier site (read 29 October 2026), it described letting "PMs, designers, operators make changes directly on their live product" and auto-generating a PR for engineering to review and merge, with no public price.

### Frend

"Describe a change. Watch it built in a live preview of your app. Review the pull request." Frend clones a GitHub repository into an isolated cloud sandbox, starts your dev server and shows the change in a live preview; you can also mention @frendone on a GitHub issue and get a pull request back. It is frontend only: when an API doesn't exist yet, it "builds against a typed mock". Good pick for a team that already works from GitHub issues and wants frontend pull requests.

### Itera

(From its site as we read it on 28 October 2026; we couldn't reach it on 29 October.) Lets the team "propose changes to your live web product through chat" and "submit it for engineering review" as AI-generated pull requests. Builders pay per seat; "Collaborators are always free". Good pick for teams that want a PR from a chat on the live product. We compare it in more detail in our [Itera alternative](/blog/itera-alternative) post.

### Clogless

The description below is as its site described it until 21 November 2026; its site now describes a different product.

"A live sandbox on your real codebase. Ship changes as pull requests that engineering reviews." It runs in its own cloud sandbox and connects to six ticketing tools, Jira included. Good pick if you want a cloud workspace that turns tickets into PRs. More in our [Clogless alternative](/blog/clogless-alternative) post.

### Revyse

"Ship new features to your live app. You and your team ask for it on the live site. Revyse builds it in your code, and nothing goes live until it's approved." A developer connects the app once with \`npx revyse init\`; after that, anyone on the team can ask for changes on the live site, in the dev server or from the dashboard. Each change gets its own branch, a pull request and a preview, and reaches production the way the project chose: promoted from the preview, straight away once the checks pass, or after named reviewers approve ("Your host deploys the merge; Revyse never does"). It supports Next.js 14 to 16 (Vite, Create React App, Vue, Svelte and Nuxt are "Not supported"), and labels changes to authentication, payments and database schemas so a reviewer looks closely. Good pick for Next.js teams that want the person who asked to ship changes, with or without a reviewer.

### Revise (revise.build)

A different product from Revyse. "Edit your existing website without writing code. Connect your repository, change the real interface on phone or web, and send it to your developer for review." You select an element and adjust it, or describe the change to AI, in "a separate preview" that runs in its cloud, and "Your developers decide which parts are yours to change." Choosing Send for review "creates a pull or merge request", and Revise "does not automatically publish the change." Good pick for designers and marketers who want visual edits on an existing website repo and a pull request for the developer.

### Plusma

"Describe a change, preview it live, iterate until it's right, and hand your team a clean PR." It connects to your GitHub repo and "Every change spins up an instant preview environment" in its cloud. Good pick for PMs and designers who want to iterate on a cloud preview and then hand engineering a PR.

### Productmind

"Produtyping: production-ready prototyping." You "describe the change in plain words and watch the app update" in an isolated sandbox, either in Productmind's cloud or on your own machine with its CLI, which runs your own Claude Code or Codex. Each change is saved to the session's branch; when it looks right, "the agent opens a pull request", and "Productmind never merges a pull request on its own." A person can also turn on Auto-merge for a pull request, "which merges once every check passes". It works with GitHub, GitLab and Bitbucket, and sits inside a wider suite (specs, feature requests, customer feedback). If you have no engineers, a Productmind Architect, a person from its team, can review the code, billed by the hour. Good pick if you want a product-engineering suite that ends in a pull request.

### Vixentio

"Many agents. One team." Vixentio is "a multiplayer coding environment: one workstation for your team and your AI agents, as Vix Code on a Mac and in the browser." Reviewers sign off as Design, Product or Technical; "Technical sign-off is required whenever an agent changed code." Approving a version does not publish it: an editor chooses Publish to GitHub; the pull request opens through the Vixentio GitHub App, and the team merges it on GitHub or from Vixentio, where an approver presses Merge pull request once the checks pass (a Publish agent can also merge after a person confirms, unless the team chose Bypass Permissions). Starting a task needs a Team editor seat ($39.99 a month; viewers and commenters are free). We didn't find a Jira integration on the pages we read. Good pick if you want named sign-offs and a single pull request your team approves before it merges.


### Soffi

**Soffi** — "Collaborative staging on your real product." Soffi connects to your GitHub repository and hosts a live, isolated copy of the product for each pull request, on a "data twin" of your backend so no production data is involved. PMs, designers and engineers edit and comment on the same running version, and every change goes back as a pull request your team reviews and merges. The clearest difference from Butterneck: Soffi hosts and runs the environments for you and returns a pull request; Butterneck uses the app already running on a developer's connected computer and the coding agent signed in there, and never opens a pull request. Good pick for larger teams that want hosted staging for every PR and are fine with a demo-led start.

### Fei Studio (AutonomyAI)

"Describe a change and it opens a merge-ready pull request in your real codebase — your engineers approve every merge." A PM describes the change in plain language, a screenshot or a Figma file; it builds it with your own components and design tokens, renders it, and opens a pull request. Since July 2026 a PM can also start a task from Claude Code, Grok Build (formerly Cursor) or another MCP client and check it on a link to its live sandbox. It can pull in a Jira issue by ID or URL as the instructions, and it's priced per task rather than per seat. Good pick for product teams with a design system who want PM requests to arrive as pull requests.

### Ovren

"Ship coding tasks without waiting on developers." You or a developer installs its GitHub App once; then anyone on the team describes a change, Ovren works on "a safe copy of your project", shows "a live preview of every frontend change", and opens a pull request "into the branch your team already merges into", with a report of what it changed. You pay per change from a balance you top up. Good pick if you want occasional changes delivered as PRs without a subscription.

### Flex

"Give every teammate an AI software developer." A request from Slack, Linear or Flex itself becomes an isolated branch and a live preview, and engineers "review the code, control the merge, and decide what reaches production." Previews run on a self-hosted runner in infrastructure your team controls, using your own model keys. It also builds internal tools. Good pick for a team that wants previews on its own infrastructure and a pull-request flow.

### PinAppAI

A "visual change-request layer for AI-built sites". Reviewers drop pins on the live site, the developer's agent applies them, and reviewers approve or reject on a generated page. It's the closest to Butterneck in spirit: reviewers are free on every plan, and the developer's own agent applies the changes. Good pick if you're a solo builder collecting client feedback on a deployed site.

### Handle Studio

"Design directly in production code." It's free, open source, needs no account, and works with the agents designers and developers already use. The trade-off is that the person making the change installs and runs it (Studio needs macOS 13+ on Apple Silicon). Good pick for designers who are comfortable running a local repo.

### Hexby

"Your codebase, turned into a design canvas — powered by your AI agents." A designer or PM opens the project in Hexby's desktop app on their own computer, with a coding agent installed and signed in there, and refines the real screens on a canvas. Teammates review the before-and-after in a browser without installing Hexby, and an approved change is handed to developers as a GitHub pull request. It's free during its beta, and it uses your own agent account, since Hexby doesn't include AI usage. Good pick for designers and PMs who can run the project locally and want a visual review before the PR.

### Figma Make (on your codebase)

"You can use Figma Make to ship the UI changes you want directly into your team's real codebase." In a closed beta that started on 28 May 2026, a designer or PM uses the Figma Beta desktop app for Mac to open a local repository (or clone one from GitHub) and change the running app by adjusting properties, annotating elements on screen or chatting. Each prompt is saved as a local commit, and when the work is ready they open a pull request for engineering. An engineer sets up each repository once, and for now Figma says designers who already have access to the codebase are the best fit. Good pick for design teams already working in Figma who can run the project on a Mac.

### Layrr

"Point, click, and edit your running web app." A free, MIT-licensed proxy in front of your local dev server that uses Claude Code, Codex CLI or Gemini and "commits successful edits with a [layrr] prefix". Whoever runs it needs the repo, and its last release was in May 2026. Good pick for developers who want a free visual overlay on their own machine.

### PulseDev

"Point at your site. Approve the fix." Click any element on your running site and say what's wrong: "PulseDev asks Claude Code, Codex or Gemini for a proposed diff that you review and apply in the widget." It uses the agent plan you already pay for and "Runs on your machine, no PulseDev cloud". Like Layrr, whoever uses it runs the project locally. Pro is regularly $12 a month or $96 a year (as of 11 November 2026, when a promo code was lowering it). Good pick for a technical founder or designer who wants a visual fix loop on their own Mac.

### medit

"Point at your app. Say the change. Watch it ship." An overlay inside your running app: click an element, describe the change, and your own coding agent writes the code on its own branch, with a per-branch preview; with a GitHub token it opens the pull request. Like Layrr and PulseDev, someone runs it on the machine where the app runs; the overlay also opens on other devices on the same network. Its homepage now also describes shared sessions: "The same session opens on every screen: the PM types, the designer watches the change land — live."

### Onlook

"A free, local-first editor where designers craft exceptional experiences in code." A desktop app that puts a canvas over your real codebase: it works on a worktree copy of the repo with the Claude Code or Codex plan you already have, shows versions of a screen side by side, and every change lands as a pull request you can review or throw away. Like Layrr, PulseDev and medit, whoever uses it runs the project on their own computer. Good pick for a designer exploring many versions of a screen in the real app.

### Modeinspect

"A design canvas with your live product, components and tokens built in", aimed at "the last 20%" after vibe coding. It runs in the cloud, so no local dev machine is needed. You can send anyone a link to the live change, no Modeinspect account needed, to collect comments, and every change becomes a pull request. Good pick for design engineers polishing UI.

### Builder.io

"Ship the changes that can't wait." A PM points Builder at a Slack thread, Jira ticket or PRD, builds a first version from the product's own components, and stakeholders comment on the live preview; the result reaches engineering as code to review and merge. Its Jira and Slack agent is on the Team plan. Good pick for a PM who wants to build the first version themselves in a visual editor.

### Netlify Agent Runners

"Prototypes that become the product." A PM describes the change in a prompt; the agent writes the code in the team's repository, deploys a preview and opens a pull request that developers finish and merge. Good pick for a PM who wants a shareable preview URL and is happy for the hand-off to be a PR, especially if your site already deploys on Netlify.

### Workshop

"Go from idea to clickable prototype in minutes." Its Desktop app can pull in your codebase, but the output is a prototype with mocked data, which engineering "can pick up where Workshop left off". Good pick for exploring an idea before committing to a real change.

### Else

"Preview environments with AI editing." An engineer opens a PR, Else spins up a live environment of the full stack, and PMs, QA and designers fix things in place. It works after a PR exists, so it can sit alongside tools that work before one. Good pick for teams that want richer PR review.

### Synlets

"Tickets in. Pull requests out." Assign a ticket and its agent writes the change and opens a PR, then iterates on review comments. Credit-based plans with no per-seat fees. Good pick if you want tickets turned straight into PRs in the cloud.

### Inspect (Ramp)

a cloud coding agent you give a task "from wherever you do your work: Slack, GitHub, Linear, on the web, or on the run", which returns "a visually validated and fully reviewed pull request". Sessions are shared, so teammates can add context before review. Early access only. Good pick if your team lives in Slack and wants a cloud agent that ends in a pull request.

### Vision (vson.ai)

teammates "build in the same room, not in silos": one shared live session with the same chat and the same preview, live cursors, and comments pinned to the preview. Every change runs in an isolated preview and arrives as a pull request an engineer reviews, and the team can set "free zones and review zones", for example an admin area anyone can change while anything touching the database needs approval. Good pick if several non-developers want to build together on one GitHub repo, with engineers reviewing pull requests.

### Remix

"One multiplayer canvas where humans & agents research and build, and you decide what ships." Connect your GitHub repo and Remix builds variants of a screen "on your real code, safely away from production"; with no repo yet, you "Paste your URL to get a high-fidelity copy you can change." Teammates follow each other live, comment on the app and "branch off any variant". You can also use it "right from Claude Code or Codex", on "the subscription your team already pays for". "Every variant runs in its own sandbox. Nothing touches production until you merge to GitHub." Good pick if a product team wants to compare several variants of a screen before engineering reviews a PR.

### Kosuke

"Describe the change in a chat session, check it in the Preview, and press Open PR." An engineer imports and deploys the project once; after that, people who don't write code can start sessions, and engineers "review and merge the pull request as usual". Changes come back with "a prototype, a recording, a verdict" to judge. It runs your own Claude Code or Codex subscription in its cloud sandboxes and charges for sandbox hours. Good pick if you want each PR to arrive with a recorded check of the change.

### Specship

Ticket-to-PR automation that starts from acceptance criteria and failing tests, with an optional auto-merge for low-risk PRs in private beta. Pricing isn't published yet. Good pick for small teams that want test-first automation.

### CoderHelm

"Assign a GitHub issue or Jira ticket and get a pull request", plus CI fixing, PR review and alerts-to-fixes, hosted or in your own AWS account. In closed beta. Good pick for engineering teams that want an engineering-ops agent.

### Epicraft

"Your AI developer lives inside Jira. Create a ticket. Assign the bot. Watch it write code, push a branch, and open a PR — all from Jira comments." It "posts an implementation plan, and waits for your 👍", and says "The PM is the user, not the developer". We couldn't find a public price. Good pick if you want PMs to turn Jira tickets into PRs.

### CodeHerder

An engineer connects "a device and a repository" once, then product people file tasks and its agents plan, build, review and merge them, each in its own git worktree, on a machine you already have or in your AWS account. By default, "no person approves the plan, the code or the result"; teams can add approval gates or a required human approval on the git host. Plans are priced by concurrent agents, not seats. Good pick if you want agents to take a task all the way to merge on your own hardware.

### Butterneck

The person who asks opens a link (or labels a Jira ticket and assigns it) and chats beside a live running copy of the app while the developer's own agent makes the edit on a computer the team connects. They check the change in the preview and keep refining. Butterneck doesn't open pull requests, merge or deploy: a developer reads the conversation and the diff and decides whether it becomes a PR through the team's usual process. The agent edits the files on the connected computer, the code context it reads goes to that agent's AI provider, and the preview and the chat reach it through Butterneck's servers, so this isn't an "everything stays local" tool. Starting from a Jira ticket isn't unique to Butterneck either: Synlets, CoderHelm and Epicraft (which is also built for PMs) start from tickets too, and Clogless did as well (until 21 November 2026; its site now describes a different product), while CodeHerder also runs agents on a machine the team connects; Productmind's CLI can run its sessions on your own machine. Since 28 October 2026, GitHub's own [Copilot Automations](https://github.blog/changelog/2026-10-28-new-tools-triggers-and-cost-controls-for-copilot-automations) can also start when an issue is labeled or assigned. The difference is what comes back: a live preview on the developer's own running app, and no pull request until a developer decides. The person asking doesn't install anything or need the project on their own computer: the developer's connected computer runs the app and the agent, and the requester only needs the link. Not the right pick if you want a tool that creates the PR for you; several above do that well. To see the flow before connecting a computer, [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed.

## How to choose

- **You want a prototype to explore an idea:** Workshop, Modeinspect.
- **You want a ticket turned into a pull request automatically:** Synlets, Specship, CoderHelm, CodeHerder (Jira's built-in options are worth a look too).
- **You want a ticket in Jira turned into a PR, with the PM as the user:** Epicraft, Synlets, CoderHelm.
- **You want a cloud preview you iterate on, then a PR:** Plusma, Revyse (cloud), Revise, ronda, Ovren, Flex, Vision (a hosted "isolated environment" for each change), Remix (variants built on your real code, each in its own sandbox), Lightsprint, Sparkles, Alloy, Builder.io, Netlify Agent Runners, Kosuke, Productmind, Vixentio, Soffi.
- **You want a PR from a plain-English request:** ronda, Fixdog, Itera, Clogless (until 21 November 2026; its site now describes a different product) and Frend.
- **You want the requester to publish small changes themselves:** Refinar, Revyse.
- **You want better review once a PR exists:** Else.
- **You're a designer or developer who'll run the tool yourself, with your own coding agent:** Handle Studio, Hexby, Layrr, PulseDev, Modeinspect, medit, Onlook.
- **You're a designer already working in Figma, on a Mac, with access to the repo:** Figma Make (closed beta).
- **You want the person who asked to check the change before any PR exists, without installing anything:** PinAppAI, Butterneck.

Check dates: prices and quotes were re-read on each tool's own pages on 29 October 2026, except Itera (see the note under the table). Hexby, Figma Make, Inspect, Vision, Remix, Lightsprint, Sparkles, Alloy and medit were checked on 30 October 2026; Builder.io, Netlify Agent Runners, Kosuke and PulseDev on 31 October 2026, and Netlify Agent Runners' pricing and agent list again on 19 November 2026; Revise on 6 November 2026; Productmind on 7 November 2026. PulseDev and ronda were checked again on 9 November 2026, and PulseDev, ronda, Productmind, Revyse and Vixentio were re-read on 11 November 2026; Revyse again on 30 November 2026; Frend on 22 November 2026; Modeinspect and Onlook on 24 November 2026; Soffi on 25 November 2026; medit again on 26 November 2026; Lightsprint and Productmind again on 27 November 2026. Vixentio was re-read on 2 December 2026. Remix was re-read on 2 December 2026. Prices and features change. Tell us if something here is out of date and we'll fix it.

For a product manager who wants to try Claude Code without setting up the repo, see [Claude Code for product managers](/blog/claude-code-for-product-managers). For how far a PM can go without engineering, and where a developer still decides, see [can product managers change the app without engineering?](/blog/let-product-managers-change-the-app-without-engineering) For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers).

## FAQ

### Is there an AI coding agent for people who don't code?

Yes, several. Most of the tools above let a PM, designer or operator describe a change in plain language and have a coding agent make it in the team's real codebase. They differ in what comes back: a prototype (Workshop), a pull request (ronda, Fixdog, Itera as of 28 Oct, Clogless (until 21 November 2026; its site now describes a different product), Frend, Synlets, Ovren, Flex, Productmind, Vixentio), a merged change (CodeHerder, when no approval gate is on; Revyse, when the project's release setting allows it; Productmind, when a person turns on Auto-merge for a pull request), or a live preview the person who asked checks before a developer decides (Butterneck, PinAppAI).

### Can a non-developer change an existing app without breaking it?

Keep a developer in the decision. Look for three things: the change is shown on a preview before anything ships, a developer reviews it, and risky areas like login, billing and data stay with engineering. Our [AI change request policy template](/blog/ai-change-request-policy-template) lists what to fence off. On the Git side, protect the main branch so changes only land through a reviewed pull request; [how to let non-engineers ship frontend changes as pull requests](/blog/how-non-engineers-can-ship-frontend-changes-as-pull-requests) covers branch rules and CODEOWNERS. For the whole process, from asking on a live preview to who decides what ships, see our guide to [AI change requests for product teams](/blog/ai-change-requests-for-product-teams).

### Can I change my existing web app with AI without a developer?

On your own computer, yes, if you can run the project yourself: tools like Layrr and PulseDev put a point-and-edit overlay on your local dev server, and a coding agent such as Claude Code edits the source. If the app belongs to a team, someone still decides what ships. Tools like ronda and Revyse (in its cloud mode) turn your request into a pull request for the team to review. In Butterneck you don't need the project on your computer: you ask on a live copy of the app, the developer's own agent makes the change on a computer the team connects, and a developer decides what goes live. Butterneck never opens a pull request, merges or deploys.

### Is there a Figma Make alternative for PMs who aren't on a Mac or can't get into the beta?

Figma Make on your codebase is a closed beta for now: access is by waitlist, it runs in the Figma Beta desktop app for Mac (Figma says Windows support is planned), and the person using it needs access to the repository (as of 30 October 2026, per [Figma's help article](https://help.figma.com/hc/en-us/articles/40789739982871-Make-in-your-local-codebase-Setup-gotchas-and-troubleshooting)). ronda builds the change in an isolated live sandbox and opens a pull request; Refinar builds it on a copy of the live app, and the requester publishes it or sends it to engineering. With Butterneck, the person asking opens a link in a browser, with no repository, desktop app or Mac on their side: a developer connects a computer that already has the project, the coding assistant already signed in there makes the change, and the person asking checks it on the live preview. Butterneck does not commit, push or open a pull request; a developer decides what ships.

### Which of these tools let engineers review and approve a change before it merges?

The "What you get back" column shows what each tool hands over for review: a prototype, a pull request or a live preview. Whether a merge can skip review depends on each tool's settings and your repository rules, so check its own page. Butterneck itself doesn't commit anything: the person who asked checks the change on a live preview, then a developer reviews the diff in their own tools and decides whether to commit it, open a pull request and merge. Our post on [checking a live preview before the pull request](/blog/live-preview-before-pull-request) explains what the requester checks and when a developer takes over.

### Which tools on this list are alternatives to each other?

Tools on the same line of "How to choose" above do the same job, so they are the closest alternatives to each other. If you are looking at ronda, the other tools that turn a plain-English request into a pull request are Fixdog, Itera, Clogless (until 21 November 2026; its site now describes a different product) and Frend. If you like that Revyse can let the person who asked publish small changes, Refinar does that too. For a prototype to explore an idea, as with Modeinspect, look at Workshop. If you'd rather the person who asked check the change before any pull request exists, PinAppAI and Butterneck work that way.

### What are the alternatives to Modeinspect?

Modeinspect is a cloud design canvas connected to your codebase: you can share a link to the live change for comments, and every change opens as a pull request. On this list, Workshop is the other pick for a prototype to explore an idea. Handle Studio, Hexby, Layrr, PulseDev, medit and Onlook suit a designer or developer who runs the tool themselves with their own coding agent. If the person asking shouldn't need a design tool or the repository, ronda, Revise and Builder.io give them a cloud preview to iterate on and then a pull request, and with Butterneck they check the change on a live preview before any pull request exists.

### Does Butterneck open a pull request?

No. Butterneck never opens a pull request, merges or deploys. The person who asked checks the change on a live preview, and a developer reviews the diff and ships it the team's usual way.
`,
};
