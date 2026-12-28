import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "bubo-and-the-christmas-eve-banner",
  title: "Bubo and the Christmas Eve banner",
  seoTitle: "Bubo and the Christmas Eve banner",
  description:
    "On Christmas Eve, a well-meaning marketing lead asks for one festive snowflake banner before the holiday rush. It looks right on desktop and breaks the mobile header. Bubo keeps the workshop window shut until the person who asked has looked at a live preview on a connected developer computer, and a developer decides what goes live.",
  date: "2026-12-22",
  author: "The Butterneck team",
  tags: ["Bubo", "stories", "Christmas", "holiday code freeze", "change requests", "live preview", "product teams"],
  cover: {
    src: "/blog/cover-bubo-and-the-christmas-eve-banner.png",
    alt: "Butterneck blog cover: Bubo and the Christmas Eve banner, with Bubo the owl above the title beside a card showing a snowflake banner request that breaks the mobile header.",
    width: 1200,
    height: 630,
  },
  body: `
It is Christmas Eve, a little after four in the afternoon. A marketing lead opens the chat and types one cheerful sentence. Can we add a festive snowflake banner to the top of the home page before the holiday rush?

It is a small ask, and a kind one. It is also the last afternoon anyone on the team plans to work until the new year. Most of the developers have already closed their laptops. The one who is still online is finishing the release notes.

The banner is a few lines. The risk is the timing. A change that goes live on Christmas Eve, and turns out to be wrong, waits for someone who is not coming back until Monday.

![On Christmas Eve, a small festive ask arrives at the workshop window.](/blog/bubo-3d.png)

This is a holiday story from the workshop. Bubo is Butterneck's owl. Each story is one delay a product team already knows, and this one is about the small change that wants to go live on the busiest day of the year, before the person who asked has seen it on a phone.

> **In short:** A festive banner sounds harmless, but on Christmas Eve nobody is around to notice if it breaks something. Put the request on a live copy of the app, on desktop and on mobile. The coding assistant already signed in on a connected developer computer makes the edit. The person who asked looks, and catches the broken mobile header while the change is still unshipped and nothing has been deployed. A developer then decides what goes live. Butterneck does not commit, push, or open a pull request, and never merges or deploys.

## The festive ask

The marketing lead means well. The holiday campaign starts at midnight, and a plain home page feels like a shop with the lights off. "Just one snowflake banner" sounds like the kind of change that cannot hurt anyone.

That is how small changes talk. They arrive with a smile and a deadline, and they skip every question that a bigger change would have to answer. Where does the banner sit? Does it push the menu down? What happens on a narrow screen? Does it cover the search box?

On a laptop, those questions rarely matter. On a phone, where most holiday shoppers are, they matter a lot.

![Just one banner sounds like the change that cannot hurt anyone.](/blog/bubo-3d.png)

## The quiet afternoon

The developer who is still online reads the message and hesitates. Adding a banner is easy. Checking it on every screen, on Christmas Eve, with everyone else already gone, is not.

The usual path would be familiar. Someone makes the banner. Someone deploys it to a test site so the marketing lead can see it. Someone waits for a reply. If the reply comes after the developer has left, the banner either waits until Monday or goes live on trust.

Going live on trust, the evening before the busiest shopping days of the year, is how a festive banner becomes a support ticket.

## The look

There is a shorter way, and it does not need a deployed test site.

The request goes onto a live copy of the home page. The coding assistant already signed in on a connected developer computer makes the edit there. Nothing is deployed to show that copy. The marketing lead opens the preview.

On desktop, it is lovely. A soft row of snowflakes, the campaign colours, the greeting in the right place. She is about to say yes.

Then she switches the preview to a phone-sized screen. The banner has pushed the mobile header down, and the menu button has slid off the side of the screen. The snowflakes look festive. The navigation is gone.

![On desktop it is lovely. On mobile, the menu button has slid off the screen.](/blog/bubo-3d.png)

## The window

She says what she sees. The banner is right on desktop, but the mobile header is broken. Please keep the menu where it is.

The fix is small, because it was caught early. The banner sits below the header on narrow screens, and the menu button stays where shoppers expect it. She looks again, on desktop and on mobile, and this time both are right.

Bubo still does not open the window. A look means "this is what I asked for." It does not mean "ship it." The developer reads the conversation, reviews the change, and decides whether it goes live before the holiday rush or waits. If it looks clean, they publish it the way the team already does. If anything feels off, they leave the window shut, and nobody's holiday is spent on a rollback.

![The person who asked looks first. A developer decides what goes live, even on Christmas Eve.](/blog/bubo-3d.png)

## The same order in Butterneck

We make Butterneck, and it is built in this order.

- A person describes the change on a live copy of the app, on the page they mean. For [product managers](/product-managers), designers, and marketing leads, the request and the screen are in the same place.
- The coding assistant already signed in on a connected developer computer makes the edit. That connected computer already has the project. Nothing is deployed to show the preview.
- The person who asked looks at the running copy, on desktop and on a phone-sized screen, and says what is still wrong while the change is still unshipped.
- A developer reads the conversation, reviews the change, and decides whether it ships, including during a holiday code freeze.

For the story that started the workshop, read [Bubo and the change that wanted to fly](/blog/bubo-and-the-change-that-wanted-to-fly). For the preview itself, see [live preview before the pull request](/blog/live-preview-before-pull-request).

Butterneck does not commit, push, or open a pull request, and never merges or deploys. The developer publishes it the way the team already does, or leaves it.

**See it on a running app:** [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed, before connecting a computer.

## What comes next

The next holiday story is a resolution. On New Year's Eve, the workshop decides to stop passing tiny changes through five hands in the dark, and to look at the running screen first. Read [Bubo and the new year resolution](/blog/bubo-and-the-new-year-resolution).

## FAQ

### What problem is this story about?

The small, well-meaning change that wants to go live right before a holiday, when few people are around to check it. A festive banner can look right on a laptop and break the mobile header. If nobody looks at the running screen first, the problem shows up for customers while the team is away.

### Can we check a holiday change without deploying it?

Yes. On a Butterneck preview, the edit is made on a connected developer computer, and the preview is a running copy of the app there. Nothing is deployed to show it. The person who asked can switch between screen sizes and say what is still wrong before anything goes live.

### Does the marketing lead's approval publish the banner?

No. A look means "this is what I asked for." A developer still reviews the change and publishes it the way the team already does, or leaves it. Butterneck does not commit, push, or open a pull request, and never merges or deploys.

### What if the team is in a holiday code freeze?

The preview does not change the freeze. It only lets the person who asked see the change on a running copy while a developer decides whether it waits. The decision about what goes live, and when, stays with the team.

### Where does the edit happen?

On a connected developer computer, by the coding assistant already signed in there. The preview is a running copy of the app on that connected computer. Each connected computer starts with a chosen list of people who can send requests.

### What is Bubo?

Bubo is Butterneck's owl, from our workshop stories. Each story is one delay a product team already knows, and Bubo keeps the same order in every one: the person who asked looks, then a developer decides.

## Try it

[Book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9) and bring one small change your team has been putting off until after the holidays. We will put it on a live copy. Or see [pricing](/pricing), read how [Butterneck works for product managers](/product-managers), and try an example change on the [sample shop](https://app.butterneck.com/trial) before connecting a computer. For the small changes a live app keeps needing, see [AI software maintenance](/ai-software-maintenance).
`,
};
