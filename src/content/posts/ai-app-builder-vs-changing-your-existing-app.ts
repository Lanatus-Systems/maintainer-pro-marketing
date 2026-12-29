import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "ai-app-builder-vs-changing-your-existing-app",
  title: "AI app builder or change the app you already have? How product teams should choose",
  seoTitle: "AI app builder or change the app you already have?",
  description:
    "Build a new app with an AI app builder, or change the one you already have? How product teams choose, and how PMs ask for changes on a live preview.",
  date: "2026-11-05",
  updated: "2026-11-21",
  author: "The Butterneck team",
  tags: ["ai app builder", "no code app builder", "AI change requests", "product teams", "existing codebase", "AI coding agents"],
  cover: {
    src: "/blog/cover-ai-app-builder-vs-changing-your-existing-app.png",
    alt: "Butterneck blog cover: AI app builder or change the app you already have",
    width: 1200,
    height: 630,
  },
  body: `
AI app builders have become a popular kind of AI tool. You describe an app, and the builder generates it, hosts it and lets you keep refining it by chat. For a new idea, a prototype or an internal tool, that is often the quickest path there is.

Many product teams have a different problem. They already have an app, with customers, a codebase, tests and a release process. What they need is not a new app but small changes to the one they ship. This post compares the two paths and helps you pick. We make Butterneck, which is built for the second one, so we are not neutral.

> **AI app builder vs changing your existing app, in short:** Use an AI app builder when you're starting something new and are happy for the builder to generate and host it. When the product already exists, change it where it lives: in Butterneck, a PM asks on a live preview of the running app, the coding agent a developer already uses edits the existing project on a developer's connected computer, and a developer still decides what ships.

## What an AI app builder is good for

- **New products and prototypes.** Going from an idea to something clickable in an afternoon.
- **Internal tools.** Dashboards, forms and admin screens that don't need to fit an existing codebase.
- **People without a development team.** Many builders also handle hosting and other infrastructure, so there is less to set up.

## Where an AI app builder is a poor fit

- **You already have the app.** Rebuilding it inside a builder means a second codebase, or a migration. Some builders can now import an existing repository and work on a branch of it; check who reviews each change and whether the builder can merge it for you.
- **Your release process matters.** Branch rules, CI, code review and a deploy pipeline belong to the app you already run.
- **The change is small.** A copy change or layout fix on a live product doesn't need a new project.

## Side by side

| | AI app builder | Change the existing app (Butterneck) |
|---|---|---|
| Starting point | A prompt, usually a new project | The app your team already runs |
| Where the code lives | Usually in the builder, often with an export or sync option | Your existing project, on the developer's connected computer |
| Who makes the edit | The builder's own AI | The developer's own Claude Code, Grok Build or Antigravity |
| Where the change is checked | The builder's preview | A live preview of the developer's running dev server |
| Who decides what ships | Depends on the builder and your setup | A developer, through your normal process |
| Good for | New apps, prototypes, internal tools | Small changes to a product that already runs |

Check each builder's own docs for how it handles code ownership, Git and hosting; they differ.

## How Butterneck changes the app you already have

1. A developer installs the Butterneck connector on a computer with the project and a coding CLI signed in.
2. They start the app; Butterneck gives the running dev server a share link.
3. A PM or designer opens the link and types the change next to the screen they mean.
4. The coding agent edits the existing project, and the preview updates.
5. A developer reviews the change and ships it the usual way, or throws it away.

Butterneck does not commit, push or open a pull request, and it never merges or deploys. For more tools in this category, see [tools for non-developers to change an existing app](/blog/tools-for-non-developers-to-change-an-existing-app).

**See it before you set anything up:** [try an example change on a sample shop](https://app.butterneck.com/trial) before connecting a computer. No account is needed. On your own project, the edit runs on a developer's connected computer, and a developer still decides what ships.

## What to know before you try this

- **Your AI provider's terms apply.** The coding CLI on the connected computer sends code context to its own provider, under that provider's terms. The signed-in plan has to allow use on your team's behalf.
- **Not everything stays on the computer.** Files are edited on the connected computer, but chat messages and preview traffic go through Butterneck.
- **\`.env\` is a guardrail, not a hard block.** Secret settings files are on an ignore list the AI is told to stay out of. That is an instruction, so keep production secrets off that computer.
- **The computer has to be on** for the preview to load and for work to start. Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug.

## FAQ

### What is an AI app builder?

A tool that generates an app from a plain-language description and lets you refine it by chat. Many also host the result.

### Should we use an AI app builder for an app we already have?

Usually not for small changes. Rebuilding an existing product in a builder creates a second codebase. A few builders can import your repository instead and work on a branch; then the question is who checks each change and who merges it. Changing the app where it already lives keeps your codebase, tests and release process.

### If an AI app builder has branches and a merge button, isn't that the same review?

Not quite. A branch can give a bigger change its own preview so it doesn't hold up smaller fixes. Aha! Builder, for example, added feature branches on 16 November 2026, "each with its own application preview". As its post puts it, when you are ready, "merge your changes into the main branch and deploy the updated application" ([Aha! Builder, 16 November 2026](https://www.aha.io/blog/build-features-in-parallel-with-branches-in-aha-builder)). If the person building can also merge that branch and deploy it from inside the builder, that is a different review from a developer reading the diff before anything merges. That suits an app that lives in the builder. For the app your team already runs, the question is who reads the diff before anything merges. In Butterneck each copy can be a git worktree with its own checkout and branch, the person who asked checks the change on a live preview, and a developer reviews the diff, then commits it and opens a pull request through your usual review. Butterneck never merges or deploys.

### Is there a no code way to change an existing app?

For the requester, yes. With Butterneck a PM or designer types the change in plain words on a live preview, and a developer's coding agent edits the code. A developer still reviews the change and decides what ships.

### Is there an AI coding assistant for product managers that changes the existing app instead of building a prototype?

Yes. AI app builders usually generate a new app or a prototype, and coding assistants are usually run by someone working in the repository. With Butterneck, a PM opens a share link to the app the team already runs, asks for the change in plain words, and the coding agent a developer already uses (Grok Build, Claude Code or Antigravity) edits the existing project on a developer's connected computer. The PM checks the result on the live preview. Butterneck does not commit, push or open a pull request; a developer reviews the change and decides what ships. If you want to run Claude Code yourself, see [Claude Code for product managers](/blog/claude-code-for-product-managers).

### Does Butterneck host or deploy the app?

No. The app runs on a developer's connected computer for the preview, and your team deploys the way it already does.

### Is there an alternative to Replit or Lovable for changing an existing company codebase, with a developer approving the change?

Yes, if the tool works on the code your team already runs instead of starting a new project. With Butterneck, a PM or designer asks for the change on a live preview of your existing app, the coding agent your developer already uses (Grok Build, Claude Code or Antigravity CLI) edits the project on a developer's connected computer, and a developer reviews the change and decides what ships. Butterneck never commits, pushes or opens a pull request, so approval stays with your developer and your usual review. For a comparison with Lovable on an existing app, see [Lovable alternative for teams with an existing app](/blog/lovable-alternative).

## Try it

[Book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9), or see [pricing](/pricing) and start on the free Starter plan. For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers).
`,
};
