import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "holiday-code-freeze-last-minute-copy-changes",
  title: "Holiday code freeze: how to handle last-minute Christmas banner and copy changes",
  seoTitle: "Holiday code freeze: last-minute Christmas copy changes",
  description:
    "December code freeze meets last-minute Christmas banner and pricing-copy requests. Prepare the changes on a live preview, and let a developer decide what goes live.",
  date: "2026-12-22",
  author: "The Butterneck team",
  tags: [
    "code freeze",
    "holiday code freeze",
    "change management",
    "holiday campaigns",
    "product teams",
    "live preview",
  ],
  cover: {
    src: "/blog/cover-holiday-code-freeze-last-minute-copy-changes.png",
    alt: "Butterneck blog cover: Holiday code freeze: how to handle last-minute Christmas banner and copy changes. Prepare each change on a live preview; a developer decides what goes live.",
    width: 1200,
    height: 630,
  },
  body: `
Every December, two things happen at the same time. Engineering teams close the year with a code freeze, so the production app stays stable while people travel. And marketing teams run their biggest campaigns of the year: Christmas banners, gift guides, holiday pricing copy, delivery cut-off dates, and a New Year sale waiting right behind them.

The result is a familiar squeeze. A banner needs new wording on the 21st. A discount code shown on the pricing page is wrong. A "ships before Christmas" line has to change because the cut-off moved. The people who can safely edit and release the app are on leave, or they are protecting the freeze on purpose.

This post is a practical way through that: how product and marketing teams can prepare last-minute holiday changes during a code freeze without pulling engineers off PTO and without shipping anything unreviewed. We make Butterneck, so we show where it fits near the end. The planning steps work with any setup.

> **In short:** A code freeze decides what goes live, not what can be prepared. Collect holiday change requests early, sort them by risk, and prepare the safe ones (banner text, campaign copy, labels, small UI tweaks) on a live preview of the running app. The edit happens on a connected developer computer, and nothing is deployed. The person who asked checks the screen, and a developer reviews the real diff and decides what goes live, before the freeze, during it under an exception, or right after it ends.

## Why December creates so many small change requests

Holiday changes are rarely big features. They are small, visible, and time-sensitive:

- **Banner and hero copy** for Christmas, Boxing Day, and New Year sales.
- **Pricing and offer wording**, such as a discount percentage, a promo code, or the date an offer ends.
- **Dates and deadlines**, like "order by 20 December for delivery before Christmas".
- **Seasonal UI details**: a festive header, a gift-card link in the navigation, a holiday notice on checkout.
- **Corrections** found after a campaign goes live, often spotted by someone outside engineering.

Each one looks like a five-minute job. In a freeze week, each one still needs a developer to find the right place in the code, make the edit, check it, and get it through review. When the on-call developer is the only one around, those five-minute jobs queue up behind incidents and the freeze itself.

The risk runs both ways. If every request waits, the campaign goes out with the wrong banner. If someone pushes a quick fix without review because "it's only text", the freeze stops doing its job.

## What a code freeze is for, and what it does not stop

A code freeze is an agreement that production changes pause or need special approval for a set period. Teams use it around holidays, big launches, and peak traffic, when a bad deploy is expensive and fewer people are around to fix it.

A freeze is about **releasing**, not about **preparing**. Nothing in a typical freeze policy says that product or marketing cannot write down a change, look at it, or get it ready for review. The problem is usually that preparation and release are tied together: the only way to see a banner change is to have a developer make it, and the only easy place to show it is a branch or a deployed environment that nobody wants to touch during the freeze.

Separate the two and the freeze gets easier to respect:

1. **Prepare** the change where it can be seen and checked, without deploying anything.
2. **Review** it with the developer who owns the release.
3. **Release** it only when the freeze policy allows: before the freeze starts, under a written exception, or right after the freeze ends.

## A holiday change plan in five steps

### 1. Collect requests before the freeze starts

Ask marketing and product for their holiday changes one or two weeks before the freeze. A short form is enough: the page, the current wording, the new wording, the date it must be live, and who approves it. Most "last-minute" requests are known earlier; they just arrive late because nobody asked.

### 2. Sort each request by risk

Not every holiday change is the same. A useful split:

| Type of change | Examples | Who should handle it |
|---|---|---|
| Wording and visible copy | Banner text, offer end date, button label, holiday notice | Prepare on a preview; a developer reviews and releases |
| Small visual tweaks | Header colour for the season, spacing, a gift-card link | Prepare on a preview; a developer checks shared components |
| Pricing logic and checkout | Discount calculation, promo code rules, tax, payment flows | A developer from the start |
| Anything security or data related | Sign-in, permissions, customer data, integrations | A developer from the start |

The line matters. Changing the **text** that says "20% off" is a copy change. Changing how the **discount is calculated** is not. Keep the second kind with engineering, even in a quiet week. Our [AI change request policy template](/blog/ai-change-request-policy-template) helps write this split down before the holiday rush.

### 3. Prepare the safe changes on a live preview

For wording and small visual tweaks, the person who wants the change can ask for it on a live preview of the running app, on the page they mean. The edit is made on a connected developer computer, and the preview updates on the same link. Nothing is deployed, so the production app and the freeze stay untouched.

This is where most of the back-and-forth disappears. "Can the banner say 'Last day for Christmas delivery'?" is checked by looking at the banner, not by reading a ticket description.

### 4. Let the requester check the screen

The marketer or PM who asked looks at the running screen: the exact wording, how it wraps on a phone-sized width, whether the button still fits, and whether anything else on the page moved. If it is not right, they say what is still wrong on the same request.

Their check means "this is what I asked for". It does not mean "ship it".

### 5. Leave the diff for a developer to decide

When the requester is happy, the change is ready as a real code diff on the connected developer computer. A developer reads it, checks it against the freeze policy, and decides: release it before the freeze, ask for an exception, schedule it for the day the freeze ends, or discard it. Butterneck never commits, pushes, opens a pull request, merges, or deploys, so the release decision stays with the developer and the team's usual process.

## Handling requests that arrive during the freeze

Some requests will still come in late. A simple rule set keeps them from turning into either ignored campaigns or unreviewed fixes:

- **Is it a correction to something wrong or misleading?** Wrong prices, a wrong deadline, or a broken link may qualify for a freeze exception. Prepare it on the preview so the approver can see exactly what would change.
- **Is it a nice-to-have seasonal tweak?** Prepare it and queue it. It can go live when the freeze ends, already checked by the person who asked.
- **Is it logic, pricing rules, or anything near payments?** Send it to a developer, even if it looks small.
- **Is the on-call developer the only one available?** Prepared, checked changes with a clear diff take less of their time than a request that still needs explaining.

The point is not to get around the freeze. It is to make sure that when a developer does look, they are looking at a finished, checked change instead of a chat message.

## How Butterneck fits a holiday freeze

We make Butterneck, and it follows the prepare, check, decide order above.

1. A developer connects a computer that already has the project and their coding agent signed in. The app runs there, and Butterneck gives it a share link.
2. The developer chooses who can send requests: a list of people, or anyone with the link.
3. A PM or marketer opens the link, goes to the page with the banner or pricing copy, and types the change in the chat next to the screen.
4. The coding agent edits the project on the connected developer computer, and the preview updates on the same link. Nothing is deployed.
5. The person who asked checks the running screen. A developer reviews the diff and decides what goes live and when.

Butterneck never commits, pushes, opens a pull request, merges, or deploys. A developer keeps control of every release, which is exactly what a code freeze needs.

For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers). For why the requester should check the change before any pull request, see [live preview before the pull request](/blog/live-preview-before-pull-request). For the small changes a live app keeps needing, see [AI software maintenance](/ai-software-maintenance).

**See it before you set anything up:** [try an example change on a sample shop](https://app.butterneck.com/trial). No account is needed.

## What to know before you try this

- **The connected computer has to be on** for the preview to load and for work to start. Agree who keeps it running over the holidays, or prepare changes before people leave. Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug.
- **Your AI provider's terms apply.** The coding agent on the connected developer computer sends code context to its own provider, under that provider's terms.
- **Keep production secrets and production data off the connected computer**, and use development keys and seed data.
- **A preview is not an approval to release.** The freeze policy still decides when anything goes live.

## After the holidays

Changes prepared during the freeze and queued for later are a head start on January. They are already checked by the person who asked, and they come with a diff. The same habit helps all year, which is the subject of our New Year post on [why quick tweaks eat sprints](/blog/new-year-2027-stop-losing-sprints-to-quick-tweaks).

When the freeze ends, go through the queued changes before releasing any of them:

- Drop the ones that are out of date, such as a banner for a sale that has already ended. Remove seasonal banners that are still live if they are no longer needed.
- Open each remaining change on the preview again. Other releases may have changed the same page since the requester checked it.
- Ask a developer to review each diff against the current code.
- Release in small groups, and check the live page after each group.

## FAQ

### What is a holiday code freeze?

It is a period, often around Christmas and New Year, when a team pauses production releases or allows them only with special approval. The goal is to keep the app stable when traffic is high and fewer people are available to fix problems.

### Can we still prepare changes during a code freeze?

Usually yes. A freeze controls what is released, not what is prepared. Changes can be drafted, checked on a live preview, and reviewed, and then released only when the freeze policy allows.

### How can marketing change a Christmas banner without a developer doing the edit?

A marketer can ask for the change on a live preview of the running app. The coding agent on a connected developer computer makes the edit, and nothing is deployed. The marketer checks the banner on the screen, and a developer reviews the diff and decides when it goes live.

### Should pricing changes be handled this way?

Pricing **wording**, such as the text of an offer or its end date, can be prepared and checked on a preview. Pricing **logic**, such as how discounts are calculated or promo codes are validated, should stay with a developer from the start.

### Does Butterneck deploy holiday changes?

No. Butterneck never commits, pushes, opens a pull request, merges, or deploys. It edits the project on a connected developer computer so the change can be previewed and reviewed. A developer decides what ships and when.

### What does it cost to try?

Starter is free, with 100 MB of preview traffic a month. Pro is USD 9 a month, then USD 2 per GB after 5 GB. See [pricing](/pricing) for details.

## Try it

[Book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9) and bring one holiday change your team is waiting on. Or see [pricing](/pricing) and try an example change on the [sample shop](https://app.butterneck.com/trial) before connecting a computer. For the PM's side of the flow, see [Butterneck for product managers](/product-managers).
`,
};
