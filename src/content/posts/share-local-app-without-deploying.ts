import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "share-local-app-without-deploying",
  title: "Share your local app with stakeholders without deploying it",
  seoTitle: "Share your local app with stakeholders without deploying it",
  description:
    "AI change requests on a shared local app: PMs open a live link to the app on a developer's computer, ask in chat, and a developer decides what ships.",
  date: "2026-10-27",
  updated: "2026-11-18",
  author: "The Butterneck team",
  tags: ["live preview", "localhost", "share link", "stakeholder review", "product teams"],
  cover: {
    src: "/blog/cover-share-local-app-without-deploying.png",
    alt: "Butterneck blog cover: Share your local app with stakeholders through a live link, without deploying it",
    width: 1200,
    height: 630,
  },
  body: `
You changed the pricing page. It runs on your computer at \`localhost:3000\`. The product manager wants to see it before it goes anywhere. What happens next usually takes longer than the change did.

This post is about that gap: getting a running local app in front of the people who asked for it, and getting their feedback back to the project, without deploying first.

> **Sharing a local app without deploying, in short:** With Butterneck, a bridge on the developer's computer starts the app and gives it a public share link, so a PM or stakeholder opens the real running app with no staging deploy, VPN or screen share, and no account just to look. They ask for changes in a chat on that preview, the coding assistant already signed in on the developer's computer edits the project, and hot reload shows the result. Chat messages and preview traffic go through Butterneck's server, and the coding CLI sends code context to its AI provider. Butterneck does not commit, push or open a pull request; a developer decides first what ships.

## Why "just deploy it to staging" is slow

Staging works. It is also a lot of steps for "can you look at this button".

- You commit work that is not finished, or you make a branch only so it can be deployed.
- You wait for a build and a deploy.
- Staging often has different data, different settings, or someone else's half-done change on it.
- The reviewer finds one more thing. You change it locally and deploy again.

Each round is minutes at best. Often it is hours, because the reviewer is in a meeting when the deploy finishes. The change is small. The waiting is not.

## The usual workarounds, and where they fall short

### Screenshots and screen recordings

Fast to send. But a screenshot can't be clicked. The reviewer can't try the form, resize the window, or check the page next to it. Questions come back as more screenshots with red circles.

### Screen sharing on a call

Good for a walkthrough. Bad for "I'll look later". Everyone has to be free at the same time, and the reviewer is watching, not using.

### Tunnels

A tunnel gives your local port a public address. That solves the "can they open it" part. It does not solve who is allowed to open it, where the feedback goes, or what happens after someone says "make the heading shorter". You still collect the request in Slack, find the right file, and change it yourself.

Some newer share-localhost tools add a feedback layer on top: pinned comments on the page, or a voice note turned into a transcript you can hand to your coding agent. That gets the request to you faster. Someone still has to read it, find the file and make the change.

### Preview deploys per branch

Very good when you already have them. They still need a push and a build, and they still split the conversation: the preview is in one place, the comments are in another. We compare the two orders in [live preview before the PR](/blog/live-preview-before-pull-request).

## What a stakeholder actually needs

When a product manager or a support lead reviews a change, they need four things:

1. **A link that opens the real app.** Not a picture. The app, running, with its pages and forms.
2. **No setup.** No VPN, no account just to look, no "install this first".
3. **A place to say what they want next to the thing they mean.** Not a separate thread.
4. **A clear answer on what happens to their request.** Who makes the change, and who decides it goes live.

The fourth one is the part most tools skip.

## How Butterneck shares a local app

[Butterneck](/) is built around one idea: people on the product team ask for changes on a live copy of the product, and a developer decides what goes live. Sharing the running app is the first half of that.

![The Butterneck workspace, where a developer sees each copy of the project and its share link](/blog/product-sandbox-admin.png "1280x720")

### 1. Connect the computer that already has the project

A developer creates a workspace and installs a small connector, called the bridge, on a computer that already has the project. That computer needs Node.js 22 or newer and a coding assistant that is already signed in: Grok Build, Claude Code, or Antigravity (team, enterprise or API plans recommended). The bridge is paired to the workspace with a code from the admin screen.

You point it at the project folder. It can start the app for you and find the port it runs on.

### 2. Every running app gets a share link

Once the app is running, it gets a public link. Anyone you send it to opens the real app, served from your computer. No deploy, no VPN, and nobody has to know what \`localhost\` means.

Some details matter more than they sound:

- **Hot reload keeps working.** The preview passes through the dev server's live-reload connection, so when a file changes, the person looking sees it update.
- **Streaming responses and file downloads work.** Event streams pass through, and so do binary files such as office documents.
- **Looking does not need an account.** Someone can open the preview without signing up.

### 3. You choose who can ask

Opening the preview and asking for a change are two different things. You decide whose messages start the AI: a list of people, or anyone with the link. If the link is closed, a visitor can ask for access, and you allow it or decline it.

A reply from a developer in the same chat does not trigger the AI. So you can answer a question without changing any files.

## The feedback stays on the app

This is where sharing a local app becomes more than a tunnel. The Butterneck preview has a chat built in. The product manager types the change on the page they are looking at:

> Make the button say "Book a call".

The coding assistant on the developer's computer reads the request and edits the project. Because hot reload is on, the change shows up in the same preview. The request, any screenshots, and the replies stay together on that live copy.

![A request typed in the chat, and the app in the preview updating after the AI edits the project](/blog/product-chat-updates-app.gif "1280x720")

If your requests start in Jira instead, add the label \`butterneck\` to a ticket and assign it to a teammate whose Jira account is mapped to a computer that has the project. Butterneck opens its own copy named after the ticket, and the title, description, latest comments, and attached files become the request. When the AI is done, a short note and a link to the preview go back on the ticket. Setup, including how each developer's Jira account is mapped to their computer, is on the [Jira integration page](/integrations/jira). For the full walkthrough, see how a [Jira ticket becomes a live code preview](/blog/jira-ticket-to-pr-with-ai) that the requester checks before a developer decides whether to open a pull request.

## What is edited on a developer's connected computer, and what leaves it

Sharing a local app is only comfortable if you know what the outside world can touch. With Butterneck:

- The AI edits only the folder you connected. You can block other paths with ignore rules.
- Secret settings files (\`.env\`) are on the agent's ignore list (an instruction, not a hard block).
- If a turn goes wrong, you can stop it, and that turn's file changes are usually rolled back; if the rollback can't be completed, the chat says so.
- Chat messages and preview traffic go through Butterneck's server, and the coding CLI sends code context to its AI provider, as it does in normal use.
- Butterneck does not commit, push, open a pull request, merge or deploy. The change is not published until someone on your team publishes it the way you already do.

That last point is the whole design. We wrote more about it in [Human-in-the-loop AI coding: why Butterneck never merges](/blog/human-in-the-loop-ai-coding).

For how the whole flow fits together, layer by layer, read [Ask freely, ship deliberately: an architecture for human-in-the-loop AI product changes](/blog/human-in-the-loop-architecture-for-ai-product-changes).

## When sharing a local app is the right call

It fits well when:

- The change is small and visual: copy, layout, a form field, a colour.
- The reviewer is not a developer and will not clone the project.
- You want feedback on the real thing, with real behaviour, before anything ships.
- Requests arrive as Jira tickets full of comments and files, and someone has to carry them to the project.

It is not the right tool when:

- You need a long-lived environment for load tests or QA sign-off. Use staging for that.
- Your team wants the AI to open pull requests or merge on its own. Butterneck does not do that.
- There is no local project folder at all, for example a team that works only in a cloud IDE.

## A short checklist before you send the link

1. Start the app through the bridge and open the share link yourself first.
2. Decide who can ask: a named list, or anyone with the link.
3. Check that the pages you want reviewed use test data, not real customer data.
4. Send the link with one sentence on what to look at.
5. When the change looks right, publish it the way you always do.

## FAQ

### Can I share a local app with stakeholders without deploying it?

Yes. With Butterneck, the bridge on your computer starts the app and it gets a public share link. Requests to that link are relayed to the app on your computer, so there is no staging deploy, VPN or screen share, and hot reload keeps working.

### Do stakeholders need an account to view the preview?

No. Looking does not need an account. You decide separately who can ask for changes: a list of people, or anyone with the link. If the link is closed, a visitor can ask for access.

### Does preview traffic go through Butterneck?

Yes. Chat messages and preview traffic go through Butterneck's server, and the coding CLI sends code context to its AI provider, as it does in normal use. Butterneck does not commit, push, open a pull request, merge or deploy; nothing ships until someone on your team publishes the change the way you already do.

### Do we need a staging environment for every change so a PM can review it?

Not for small changes. With Butterneck, the person who asked reviews the change on a share link to the app already running on a developer's connected computer, where the coding agent signed in there (Grok Build, Claude Code or Antigravity) made the edit. Nothing has to be pushed first, and no CI pipeline, build or deploy runs before they can look; hot reload shows each edit on the same link. The trade-off is that the connected computer has to be on for the preview to load. Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug. For QA sign-off, load tests or anything that needs a production-like build, keep using your branch preview or staging environment. Butterneck does not commit, push, open a pull request, merge or deploy; a developer decides what ships.

### Can I share a native mobile app this way?

Not a native iOS or Android build. Butterneck shares web apps: the bridge starts the project's app on the connected computer, finds the port it runs on, and the share link opens it in a browser. A native app doesn't run behind a web link, so there is nothing for a stakeholder to open. If your product is a web app, the person who asked can still check the phone layout by narrowing the browser window to phone width. Butterneck does not commit, push, open a pull request, merge or deploy.

### Does it work with our stack, for example Rails, Django or Laravel?

Butterneck doesn't depend on a particular framework or language. It works with a web app that the connected computer can start with a command and that serves pages on a local port. Each app in the project has its own start command and port, which the developer sets up once (detection can fill them in from the project's files), and the share link opens that app in a browser. If your dev server reloads the page when a file changes, that keeps working on the share link. The bridge itself needs Node.js 22 or newer on that computer, whatever your app is written in. Butterneck does not commit, push, open a pull request, merge or deploy.

### What if our app needs Docker Compose or a local database?

That works, as long as the app runs on the connected computer. When the developer sets up the project, Butterneck reads its files, including a Docker Compose file, and lists what the computer needs, such as Docker Compose services running or a database to create. The developer confirms that list once. Each copy then follows its setup steps, which can include starting the database services from the compose file, for example \`docker compose up db -d\`, before the app starts. The app itself still needs a start command and a local port, which is what the share link opens. Use local or test data for previews, not production data. Butterneck does not commit, push, open a pull request, merge or deploy.

### How is this different from a localhost tunnel like ngrok?

A tunnel gives your local port a public address, and some add a login or comments on top. Butterneck also starts the app through the bridge, puts a chat on the preview, and lets you choose who can ask for changes. The coding assistant already signed in on a developer's connected computer makes the change, and hot reload shows it on the same link. Butterneck does not commit, push, open a pull request, merge or deploy.

### Can a product manager comment on my local dev server and have the AI make the change?

Yes. Some open-source review tools proxy your dev server and add a comment layer that your coding agent reads; most are designed mainly for a developer reviewing their own agent's work. With Butterneck, the product manager opens the share link from wherever they are, with no account needed to look, and types the change in the chat on the page they mean. You choose who can ask. The coding assistant already signed in on a developer's connected computer edits the project, and hot reload shows the result on the same link, so they can keep asking until it is right. Butterneck does not commit, push, open a pull request, merge or deploy; nothing ships until a developer publishes the change.

## Try it

Starter is free, with 100 MB of preview traffic a month. Pro is USD 9 a month, includes 5 GB of preview traffic then USD 2 per GB, and a workspace owner on Starter can try Pro for one month from the Billing page. See [pricing](/pricing) for the details, or read [how it works](/#how-it-works) on the home page. Or try an example change on the [sample shop](https://app.butterneck.com/trial), no account needed. For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers).

The change is usually small. Getting the request to the project is what takes the week. A link to the app that's already running on your computer removes most of that.
`,
};
