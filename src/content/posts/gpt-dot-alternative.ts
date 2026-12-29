import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "gpt-dot-alternative",
  title: "GPT Dot alternative for changing an existing app: an honest comparison of OpenAI dots and Butterneck",
  seoTitle: "GPT Dot alternative: OpenAI dots vs Butterneck",
  description:
    "How OpenAI's dots in ChatGPT (GPT Dot) and Butterneck compare for product teams: always-on agents vs change requests on a running app, pull requests, and pricing.",
  date: "2026-12-24",
  author: "The Butterneck team",
  tags: ["GPT Dot alternative", "OpenAI dots", "comparison", "AI change requests", "product teams"],
  cover: {
    src: "/blog/cover-gpt-dot-alternative.png",
    alt: "Butterneck blog cover: Ask for a change on the app you already run — GPT Dot vs Butterneck.",
    width: 1200,
    height: 630,
  },
  body: `
OpenAI calls them **dots**: always-on agents inside ChatGPT, which people also refer to as a GPT Dot. Dots and Butterneck both let you hand work to AI in plain words, but they are built for different jobs. A dot is a general, always-on agent for work and life. Butterneck is for one narrower job: a PM, designer or support lead asks for a change to an app the team already runs, tries it on a live preview, and a developer decides what ships. We make Butterneck, so we are not neutral. We have stuck to what OpenAI's public pages say, and we say where dots may be the better pick.

Everything about dots below comes from OpenAI's [Introducing dots](https://openai.com/index/introducing-dots/) post, the help center article [Pricing and billing for dots in ChatGPT Enterprise](https://help.openai.com/en/articles/20001641-pricing-and-billing-for-dots-in-chatgpt-enterprise), and [ChatGPT pricing](https://chatgpt.com/pricing), as read on 24 December 2026. Dots are changing quickly. Check OpenAI's site for the current details.

> **GPT Dot vs Butterneck, in short:** A dot is an always-on agent with its own cloud computer and browser that learns your preferences, works toward your goals around the clock, and can start Codex threads; OpenAI's launch example has a developer dot bring back complete pull requests to review. Butterneck works on the app as it already runs on a developer's connected computer: a non-developer asks for a change next to the screen they mean, the coding agent the developer already uses edits the existing project, and Butterneck never commits, pushes, opens a pull request, merges or deploys.

## What OpenAI says dots do

OpenAI introduced dots on 29 September 2026, and said on 14 December 2026 that they are "available globally on ChatGPT Plus, Pro, and all Business plans" and on by default in ChatGPT Enterprise workspaces. Its public pages describe:

- **Always-on agents.** Dots are "built to handle everything," get to know what matters to you, and can work towards your goals 24/7.
- **Their own cloud computer.** Dots use their own cloud computer, their own browser, and the apps you connect, and plugins connect them to over 4,000 apps. You can open your dot's computer to inspect its work. With permission, a dot can also connect to and use your laptop.
- **Where you reach it.** You can message or call a dot in ChatGPT on desktop, web and mobile, and message it in Microsoft Teams.
- **Proactive work.** When you aren't actively working with it, a dot looks for ways to help in the background using connected apps with tools restricted to read-only.
- **Approvals and rules.** Dots use auto-review to check actions that could affect your accounts or share information. Custom Rules let you allow specific actions, require approval, or block them.
- **Code work.** In OpenAI's example, a developer dot "watches customer feedback for recurring requests, scopes smaller improvements and bugfixes, builds and tests them, and brings you complete PRs to review with attached videos showing the changes." A dot can also start separate Codex or ChatGPT Work threads, which count toward those usage limits.

On price, ChatGPT pricing lists Dots on Plus ($20 a month) and Pro (from $100 a month), and not on Free or Go. The launch post says your first dot is included in your plan at no extra cost, with an allowance for deeper work. For ChatGPT Enterprise, OpenAI's help center says there is no fee for dots through 13 January 2027, and billing for enabled dots begins 14 January 2027.

## What Butterneck does

- A PM, designer or support lead opens a share link to the app running on a developer's connected computer and types the change in a chat next to the screen they mean. Or they label a Jira Cloud ticket \`butterneck\` and assign it. If your team tracks requests in Jira, see how to go from a [Jira ticket to a live preview](/blog/jira-ticket-to-pr-with-ai) before anyone opens a pull request.
- The coding agent CLI the developer already uses (Grok Build, Claude Code or Antigravity) edits the connected project folder on that computer. For a plain-language explanation, see [how agentic coding works for product teams](/blog/agentic-coding-for-product-teams).
- The requester checks the result on the same preview. The developer reviews the diff in their own tools and ships it through the team's usual process.

Butterneck does not commit, push, open a pull request, merge or deploy. Files are edited on the developer's connected computer, the coding CLI sends prompts and code context to its own AI provider, and preview traffic and chat pass through Butterneck's server. AI usage is not included: it runs on the coding agent plan the team already has.

## The main differences

| | OpenAI dots (as of 24 Dec 2026) | Butterneck |
|---|---|---|
| Built for | An always-on personal agent for work and life, across connected apps | Change requests on an app the team already runs |
| Where the AI works | The dot's own cloud computer and browser; can also start Codex threads | A developer's connected computer, with the coding agent already set up there |
| Who starts the work | You, or the dot itself when it spots something in the background | A PM, designer or support lead asking for a specific change |
| Pull requests | OpenAI's developer example ends in complete PRs to review | No pull request. Edited files and an updated preview; a developer decides |
| Checking the result | Review the PR, with attached videos in OpenAI's example | The requester checks the change on a live preview of the running app |
| Where you ask | ChatGPT or Microsoft Teams | A share link with a chat next to the running app, or a Jira Cloud ticket labelled \`butterneck\` |
| Price | Included on ChatGPT Plus ($20/month), Pro (from $100/month) and Business plans; Enterprise billing for dots starts 14 Jan 2027 | Starter free with 100 MB of preview traffic a month; Pro USD 9 a month per workspace, then USD 2 per GB after 5 GB |

### Always-on agent or change-request tool

A dot works on many kinds of tasks, from price matches to launch materials, and it can act before you ask. If that is what you want, Butterneck is not a replacement. Butterneck starts only when someone asks for a change to the app, and it is built around that request: the screen the person means, the edit, and a preview they can check.

### Pull requests

OpenAI's developer example has the dot bring back complete pull requests. Butterneck stops at edited files and a running preview. Some teams want the PR prepared for them. Others want nothing added to their Git history until a developer has looked. See [why we show a live preview before a pull request](/blog/live-preview-before-pull-request).

### Who asks, and where

A dot belongs to the person whose ChatGPT account it runs in. With Butterneck, a developer shares a link to the running app, and a PM, designer or support lead uses that link to ask and check, without needing access to the code or a coding agent of their own.

**See it before you set anything up:** [try an example change on a sample shop](https://app.butterneck.com/trial) before connecting a computer. No account is needed. On your own project, the edit runs on a developer's connected computer. Your team still decides what goes live.

## When dots are likely the better fit

- You want an always-on agent that handles many kinds of work and can pick things up before you ask.
- You want an agent you can reach in ChatGPT or Microsoft Teams.
- You are a developer who wants fixes prepared as pull requests to review.
- You already pay for ChatGPT Plus, Pro or a Business plan.

## When Butterneck is likely the better fit

- Your app already exists, and most requests are small: copy, layout, a missing field, a wrong label.
- The people asking are PMs, designers or support leads who want to point at the screen they mean and check the result themselves.
- You want the AI to edit files and stop there, with a developer deciding what becomes a commit.
- Requests already live in Jira and you want a label and an assignee to start the work.
- Your team already pays for Grok Build, Claude Code or Antigravity.

## FAQ

### Is Butterneck a GPT Dot alternative?

Only for one job. If you want a change made to an app your team already runs, with the person who asked checking it on a live preview, Butterneck covers that case: the coding agent on a developer's connected computer makes the edit, and a developer decides what ships. For always-on general work across many apps, dots do far more.

### What is GPT Dot?

GPT Dot is a common way to refer to dots, the always-on agents OpenAI launched in ChatGPT on 29 September 2026. OpenAI's own name for them is "dots."

### Does Butterneck open pull requests like a dot can?

No. Butterneck never commits, pushes, opens a pull request, merges or deploys. The developer reviews the edited files and decides whether to commit, open a PR, or discard the change.

### What does each cost?

Dots are listed on ChatGPT Plus ($20 a month) and Pro (from $100 a month), and OpenAI says they are on all Business plans. In ChatGPT Enterprise, there is no fee for dots through 13 January 2027. Butterneck Starter is free, with 100 MB of preview traffic a month. Pro is USD 9 a month per workspace, with 20% off annual billing, 5 GB of preview traffic, then USD 2 per GB. AI usage is not included. See [pricing](/pricing).

### Can a product manager use Butterneck without touching code?

Yes. A PM opens the share link, types the change next to the screen they mean, and checks the result on the same preview. A developer reviews the diff before anything ships. See [Butterneck for product managers](/product-managers).

## Try it

See a request run on the [sample shop](https://app.butterneck.com/trial), or see [pricing](/pricing) and start on the free Starter plan. For the PM's side of the flow, see [Butterneck for product managers](/product-managers). For a wider view, read [AI tools that let non-developers change an existing web app](/blog/tools-for-non-developers-to-change-an-existing-app), and see how Butterneck compares with two other always-on agents: [Grok Bot](/blog/grok-bot-alternative) and [Claude Duet](/blog/claude-duet-alternative).
`,
};
