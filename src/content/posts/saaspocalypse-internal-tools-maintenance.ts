import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "saaspocalypse-internal-tools-maintenance",
  title: "After the SaaSpocalypse: who maintains the tools companies build themselves?",
  seoTitle: "After the SaaSpocalypse: maintaining in-house tools",
  description:
    "The SaaSpocalypse selloff pushed build vs buy toward build. Every tool a company builds then needs upkeep. Here is how teams can keep that work moving.",
  date: "2026-12-16",
  author: "The Butterneck team",
  tags: [
    "internal tools",
    "software maintenance",
    "SaaSpocalypse",
    "build vs buy",
    "AI change requests",
    "live preview",
  ],
  cover: {
    src: "/blog/cover-saaspocalypse-internal-tools-maintenance.png",
    alt: "Butterneck blog cover: After the SaaSpocalypse: who maintains the tools companies build themselves? The build-versus-buy shift, and the upkeep that follows for internal tools built as code.",
    width: 1200,
    height: 630,
  },
  body: `
In early February 2026, software stocks fell hard, and the selloff picked up a name: the SaaSpocalypse. Most of the coverage asked whether SaaS companies would survive. Less of it asked what happens inside the companies on the other side of the story, the ones that decide to build their own tools. Building a tool is only the start. Someone has to maintain it afterwards.

> **In short:** The SaaSpocalypse, the early-2026 selloff in software stocks, pushed many build-versus-buy decisions toward build. A tool a company builds itself then needs upkeep, mostly small, visible changes asked for by the people who use it. Butterneck lets those people ask on a live preview of the running tool, and a developer decides what ships.

## What the SaaSpocalypse was

The term joins "SaaS" and "apocalypse". It describes the panic in software stocks in early 2026, and the fear behind it: that AI agents could replace many of the SaaS products companies pay for.

According to [Cirra's explainer](https://cirra.ai/articles/saaspocalypse-ai-agents-saas-market-impact), Anthropic released plugins for Claude Cowork on 30 January 2026. By the next trading day, 3 February, large-cap software stocks had plummeted. On that day, the Goldman Sachs basket of US software stocks fell 6%, its steepest one-day drop in nearly a year. In just a few trading sessions, an estimated $285 billion in global SaaS market value vanished. [TechCrunch](https://techcrunch.com/2026/03/01/saas-in-saas-out-heres-whats-driving-the-saaspocalypse/) reported that in early February, an investor sell-off wiped nearly $1 trillion in market value from software and services stocks.

Ten months later, the picture is mixed. Thordur Arnason [tracked 47 software companies](https://www.linkedin.com/pulse/four-horsemen-saaspocalypse-ten-months-thordur-arnason-zaple) through 11 December 2026. By then, 25 were up for the year and 12 were down more than 25%. Identity and security companies were up between 69% and 145%. Interface-led tools were down between 39% and 55%. His conclusion was that 2026 was "the year the market sorted software instead of burying it".

## The build-versus-buy shift

One argument ran through the coverage. If coding agents make software cheap to create, companies can build their own tools instead of buying them.

Lex Zhao of One Way Ventures told TechCrunch: "The barriers to entry for creating software are so low now thanks to coding agents, that the build versus buy decision is shifting toward build in so many cases." TechCrunch also pointed out that customers had gained leverage in contract talks. Even if they don't build their own alternative, the option to do so puts "downward pressure on contracts that SaaS vendors can secure during renewals".

Cirra made the same point about internal tools. It said AI agents were lowering the barriers "to creating internal tools", which reopened the question of whether firms should rebuild custom tools internally instead of renewing SaaS subscriptions. It also noted that canceling enterprise software wholesale is complicated by technical debt, data migration costs and compliance burdens. So many observers expect a gradual shift rather than a sudden one.

## The part that comes after "build"

Suppose a company builds its own internal tool: an ops dashboard, a finance reconciliation screen, an admin panel for the support team. The day it goes live, a new kind of work begins.

- The process changes, so a field, label or status needs to change with it.
- The people using the tool find wording that confuses them.
- A small bug shows up on one screen, such as a total that is wrong on that page.

None of this is unusual. It is the ordinary upkeep every live app needs. The difference is who asks for it. Requests for an internal tool come from the people who use it every day, such as ops, finance and support staff. They know what is wrong on the screen. What they usually cannot do is change the code.

And internal tools are often last in line. When engineering time is limited, customer-facing work tends to come first. A small fix to an internal screen can wait behind it, even when the fix itself would take minutes.

So the build-versus-buy decision has a follow-on cost that is easy to miss. A bought tool comes with a vendor that maintains it. A tool you built yourself comes with a maintenance queue of your own.

## What internal tool maintenance looks like

For the small changes, the work usually goes like this:

1. Someone who uses the tool notices a problem and describes it in a message or a ticket.
2. A developer asks which screen, which field, and what it should say instead.
3. The developer makes the change when there is time.
4. The person who asked checks it, often after it has already shipped, and the back-and-forth starts again if it isn't right.

The change itself is usually small. The slow part is getting the request to the project. Each round of clarification takes time from both the person who asked and the developer.

## Where Butterneck fits

[Butterneck](https://www.butterneck.com/ai-software-maintenance) is built for that slow part, on web apps a team already runs. That includes internal tools built as code in a repository.

- **A developer connects the tool once.** A developer installs a small connector on a computer that already has the project, starts the tool, and chooses who can send requests.
- **The person who uses the tool asks on the live tool.** They open a share link to a live copy of the running tool and go to the screen they mean. Then they describe the change in plain words, and can attach a screenshot. They don't need to install anything or use git. If your team uses Jira Cloud, a Jira ticket labeled butterneck can start the request instead.
- **An AI coding agent makes the edit.** The AI coding agent your developer already uses edits the project on the connected developer computer, and the preview updates.
- **The person who asked checks it.** They look at the same screen and say whether it is right, or what is still wrong.
- **A developer decides what ships.** A developer reads the conversation and the diff in their own tools, then publishes it the way your team already does, or leaves it. Butterneck never commits, pushes, opens pull requests, merges or deploys.

The result is that the person who knows the problem describes it where they see it, checks the result before anyone ships it, and a developer still makes the final call.

## What stays with a developer

Not every change to an internal tool belongs in this flow. On the live [AI software maintenance](https://www.butterneck.com/ai-software-maintenance) page, these stay with a developer:

- Sign-in, permissions, billing, data models and anything security-related, because they can look right on a preview and still be wrong.
- Changes to a shared component or style, since other screens use it.
- Bugs whose cause isn't on a screen you can open in the preview, such as data from another system, payments or permissions.
- Migrations and anything that deletes data.

Butterneck is also not a monitoring, dependency-upgrade or legacy-migration tool. Work starts only when a person asks.

## The limits of this approach

- **Code in a repository only.** This applies to internal tools built as code. Internal tools built on no-code platforms are maintained inside those platforms, and this is not about them.
- **Small, visible changes.** It suits the changes the person who asked can judge by looking at the screen.
- **A connected computer.** Your own tool needs a connected computer running the project.

## The takeaway

Whether or not the SaaSpocalypse turns out to be a lasting shift, the build-versus-buy question has moved. When a company builds a tool itself, it also takes on keeping that tool current. That work is mostly small changes, asked for by the people who use the tool, and it competes for engineering time. A good setup lets those people ask clearly, check the result on a live preview, and leaves the decision of what ships with a developer.

If your team maintains internal tools built as code, see [Maintain the internal tools your team built](https://www.butterneck.com/maintain-internal-tools) or [try an example change](https://app.butterneck.com/trial) on the sample shop. No account is needed.

## Sources

- TechCrunch, "SaaS in, SaaS out: Here's what's driving the SaaSpocalypse", 1 March 2026: [https://techcrunch.com/2026/03/01/saas-in-saas-out-heres-whats-driving-the-saaspocalypse/](https://techcrunch.com/2026/03/01/saas-in-saas-out-heres-whats-driving-the-saaspocalypse/)
- Cirra AI, "SaaSpocalypse Explained: AI Agents & SaaS Market Impact", published 8 March 2026, updated 30 November 2026: [https://cirra.ai/articles/saaspocalypse-ai-agents-saas-market-impact](https://cirra.ai/articles/saaspocalypse-ai-agents-saas-market-impact)
- Thordur Arnason, "The Four Horsemen of the SaaSpocalypse, Ten Months On", LinkedIn, 11 December 2026: [https://www.linkedin.com/pulse/four-horsemen-saaspocalypse-ten-months-thordur-arnason-zaple](https://www.linkedin.com/pulse/four-horsemen-saaspocalypse-ten-months-thordur-arnason-zaple)

## FAQ

### What was the SaaSpocalypse?

It was the selloff in software stocks in early 2026, and the fear that AI agents would replace many SaaS products. TechCrunch reported that in early February an investor sell-off wiped nearly $1 trillion in market value from software and services stocks.

### Why did the SaaSpocalypse push companies toward building their own tools?

Coding agents lowered the barriers to creating software. Investors quoted by TechCrunch said the build-versus-buy decision was shifting toward build, and that the option to build puts pressure on SaaS renewal prices.

### Who maintains internal tools a company builds itself?

Usually the company's own developers, alongside their other work. Requests often come from the ops, finance or support people who use the tool. Butterneck lets those people ask for small, visible changes on a live preview, and a developer decides what ships.

### Does this work for internal tools built on no-code platforms?

No. It is for internal tools built as code in a repository that a developer connects.
`,
};
