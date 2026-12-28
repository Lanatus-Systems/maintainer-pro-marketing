import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "bubo-and-the-new-year-resolution",
  title: "Bubo and the new year resolution",
  seoTitle: "Bubo and the new year resolution",
  description:
    "On New Year's Eve, the workshop makes one resolution: stop passing tiny changes through five hands in the dark. Look at the running screen first on a live preview from a connected developer computer, and let a developer review the real diff and decide what ships.",
  date: "2026-12-22",
  author: "The Butterneck team",
  tags: ["Bubo", "stories", "New Year", "change requests", "live preview", "human in the loop", "product teams"],
  cover: {
    src: "/blog/cover-bubo-and-the-new-year-resolution.png",
    alt: "Butterneck blog cover: Bubo and the new year resolution, with Bubo the owl above the title beside a card listing the workshop's resolution to look at the running screen first.",
    width: 1200,
    height: 630,
  },
  body: `
It is the last evening of the year. The workshop is quiet, and Bubo sits by the window with the year's list of small requests in front of him.

Most of them were tiny. Change the label on a plan. Move a hint under the email field. Rename a button on the settings page. None of them were hard to make. Many of them took a week, and a few came back in January as "this is not what I meant."

Outside, the year is about to turn. Inside, the question is a small one. What should the workshop do differently next year?

![Bubo reads the year's list of small requests, one week at a time.](/blog/bubo-3d.png)

This is a holiday story from the workshop. Bubo is Butterneck's owl. Each story is one delay a product team already knows, and this one is about the habit behind several of them: a tiny change passed from hand to hand, in the dark, before anyone looks at the running screen.

> **In short:** Tiny changes often pass through five hands before the person who asked sees the result, and each hand works without the screen. The workshop's resolution is to look at the running screen first. Put the request on a live copy of the app. The coding assistant already signed in on a connected developer computer makes the edit, and nothing is deployed to show the preview. The person who asked looks while the change is still unshipped. A developer reviews the real diff and decides what ships. Butterneck does not commit, push, or open a pull request, and never merges or deploys.

## Five hands

Here is how one small request travelled last year.

A product manager wrote it in a meeting note. A team lead copied it into a chat thread. A designer added a screenshot. A developer picked it up two days later and made the edit. Someone deployed it to a test site and sent a link back.

Five hands, and not one of them could see what the person who asked was picturing. The meeting note had the words but not the page. The thread had the page but not the button. The screenshot had the button but not the screen around it. By the time the link came back, the person who asked had half forgotten what they wanted, and the result was close, but not right.

![Five hands carried one small request, and none of them could see the screen the person meant.](/blog/bubo-3d.png)

## In the dark

That is what "in the dark" means here. Everyone in the chain was doing their job. They were just doing it without the one thing that settles a small change quickly: the running screen, in front of the person who knows what it should look like.

When the check comes last, every earlier step is a guess. A good guess is still a guess, and a wrong one costs another lap through the same five hands.

The first story from the workshop, [Bubo and the change that wanted to fly](/blog/bubo-and-the-change-that-wanted-to-fly), was about a change that wanted to go live before anyone had looked. The [Christmas Eve banner](/blog/bubo-and-the-christmas-eve-banner) was about a festive change that looked right on desktop and broke the mobile header. Both were really the same habit: looking last.

## The resolution

At midnight, the workshop writes down one resolution for the new year.

Stop passing tiny changes through five hands in the dark. Look at the running screen first.

It is not a promise to change faster, or to skip anyone. It is a promise about order. The person who asked sees the running screen while the change is still unshipped. Then a developer decides.

![The resolution: look at the running screen first.](/blog/bubo-3d.png)

## The first morning

On the first morning of the year, a product manager opens the app and writes a request on the page she means. Change the label on the yearly plan to say Billed once a year.

The coding assistant already signed in on a connected developer computer makes the edit on a live copy of the app. Nothing is deployed to show that copy. She looks at the running screen. The new label is right, but it now wraps onto two lines on a narrow screen. She says so, and the label is shortened while the change is still unshipped.

Then it goes to a developer. They read the conversation, review the real diff, and decide whether it ships. If it is right, they publish it the way the team already does. If it is not, the window stays shut.

The request passed through two looks instead of five hands: hers, and the developer's. Bubo blinks, and waits by the window.

## The same order in Butterneck

We make Butterneck, and it is built in this order.

- A person writes the request on a live copy of the app, on the page they have open. For [product managers](/product-managers), that means the request and the screen are in the same place.
- The coding assistant already signed in on a connected developer computer makes the edit. That connected computer already has the project. Nothing is deployed to show the preview.
- The person who asked looks at the running copy and says what is still wrong, while the change is still unshipped.
- A developer reads the conversation, reviews the real diff, and decides whether it ships.

For why the last step stays with a person, read [human-in-the-loop AI coding](/blog/human-in-the-loop-ai-coding). For the preview itself, see [live preview before the pull request](/blog/live-preview-before-pull-request).

Butterneck does not commit, push, or open a pull request, and never merges or deploys. The developer publishes it the way the team already does, or leaves it.

**See it on a running app:** [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed, before connecting a computer.

## What comes next

The workshop stories continue with the delays the new year will bring: the ticket that stays on the board, the person who reported a bug, the words customers keep asking about, and the hand that still decides. The list under the workshop stories is the chain, and a story joins it when it is written.

## FAQ

### What is the workshop's new year resolution?

To stop passing tiny changes through five hands in the dark, and to look at the running screen first. The person who asked sees the change on a live copy of the app while it is still unshipped, and a developer reviews the real diff and decides what ships.

### Why do tiny changes take so long?

Usually not because of the edit. A small request is copied from a meeting note to a chat thread, illustrated with a screenshot, picked up by a developer, and sent back as a link. Each step happens without the running screen in front of the person who asked, so a wrong guess is found late.

### Does looking first mean skipping the developer?

No. A look means "this is what I asked for." A developer still reads the conversation, reviews the real diff, and publishes the change the way the team already does, or leaves it. Butterneck does not commit, push, or open a pull request, and never merges or deploys.

### Do we need to deploy a test site for the person who asked to look?

No. On a Butterneck preview, the preview is a running copy of the app on a connected developer computer. Nothing is deployed to show it.

### Where does the edit happen?

On a connected developer computer, by the coding assistant already signed in there. The preview is a running copy of the app on that connected computer. Each connected computer starts with a chosen list of people who can send requests.

### What is Bubo?

Bubo is Butterneck's owl, from our workshop stories. Each story is one delay a product team already knows, and Bubo keeps the same order in every one: the person who asked looks, then a developer decides.

## Try it

[Book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9) and bring one small request your team carried through too many hands last year. We will put it on a live copy. Or see [pricing](/pricing), read how [Butterneck works for product managers](/product-managers), and try an example change on the [sample shop](https://app.butterneck.com/trial) before connecting a computer. For the small changes a live app keeps needing, see [AI software maintenance](/ai-software-maintenance).
`,
};
