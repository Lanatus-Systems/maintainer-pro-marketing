import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "bubo-and-the-change-that-wanted-to-fly",
  title: "Bubo and the change that wanted to fly",
  seoTitle: "Bubo and the change that wanted to fly",
  description:
    "A small change wants to go live before anyone has looked. Bubo keeps the window shut until the person who asked has seen it on a live preview, and a developer decides what ships.",
  date: "2026-12-11",
  updated: "2026-12-15",
  author: "The Butterneck team",
  tags: ["Bubo", "stories", "change requests", "live preview", "human in the loop", "product teams"],
  cover: {
    src: "/blog/cover-bubo-and-the-change-that-wanted-to-fly.png",
    alt: "Butterneck blog cover: Bubo and the change that wanted to fly. Asking is easy. Going live waits until the person who asked has looked, and a developer decides",
    width: 1200,
    height: 630,
  },
  body: `
A product manager writes one sentence. Make the button say Book a call.

The sentence is finished. The work is not. Someone asks which page. A screenshot comes back in the thread. A developer opens the project, finds a button, and sends a link so the person who wrote the sentence can see whether it is the one they meant. By the time that link arrives, the week is gone, and it was the other button.

The change was a few words. The week was the carrying: from the person who knows the screen, into a thread, over to the person who can open the project, and back again. The AI can already make an edit like that. What takes the time is getting the sentence onto the running app, where the person who asked can look, before anyone treats it as ready to ship.

![Bubo keeps that order. The window stays shut until the person who wrote the sentence has looked.](/blog/bubo-3d.png)

This is the first story from the workshop. Bubo is Butterneck's owl. Each story is one delay a product team already knows. The owl is there so the order stays the same from story to story: look first, then a person decides.

> **In short:** A small change wants to go live before the person who asked has seen the running screen. Put the sentence on a live copy of the app. The coding assistant already signed in on a connected developer computer makes the edit. The person who asked looks, and says what is still wrong, while the change is still unshipped. A developer then decides what ships. Butterneck does not commit, push, or open a pull request, and never merges or deploys.

## The sentence

It arrives sure of itself. It names a button and a few new words, and it has no patience for a conversation. In a chat, that confidence is how work starts. On a live product, it is how the wrong control gets renamed, because "the button" was never only one button.

The person who wrote the sentence is the one who can tell them apart. They can do it after three questions in a thread. They can also do it while the page is open.

![The sentence wanted to go live before anyone had opened the page.](/blog/bubo-3d.png)

## The carrying

Which page. Which screenshot. Which comment is the real one. Each question is reasonable. Together they are the job.

A developer spends the week as the person who ferries a sentence into a project and a link back out. The edit, when someone finally makes it, is the short part. The long part already happened in the thread: finding the screen, attaching the picture, deciding which reply was the request.

That is the delay this story is about. The change wanted to fly. What it needed was a place to land where the person who asked could see it.

![The week is the carrying. The edit is the short part.](/blog/bubo-3d.png)

## The look

Put the sentence on a running copy of the app, on the page they meant. The coding assistant already signed in on a connected developer computer makes the edit there. The person who wrote "Book a call" looks at that copy.

If it is the other button, they say so. The loose piece is still unshipped. It has not been published, reviewed as a release, or explained to a customer. "Hold it" is cheap on a Tuesday. It is expensive on Friday, after the wrong words have already gone live.

![They look while the loose piece is still cheap to fix.](/blog/bubo-3d.png)

## The window

Bubo does not open it. A look is the check. It is the person who asked saying, this is the button I meant. A developer still reads the conversation, reviews the change, and publishes it the way the team already does. If it is wrong, they leave the window shut.

Asking was the easy part. Going live is the part that waits for that yes.

![The window opens when a developer decides. Until then, the change waits.](/blog/bubo-3d.png)

## The same order in Butterneck

We make Butterneck, and it is built in this order.

- A person describes the change on a live copy of the app. The sentence and the screen are in the same place, so "which page" is the page they have open.
- The coding assistant already signed in on a connected developer computer makes the edit. That connected computer already has the project. Nothing is deployed to show the preview.
- The person who asked looks, and says what is still wrong, on that same copy.
- A developer reads the conversation, reviews the change, and decides whether it ships.

The same split is in [live preview before the pull request](/blog/live-preview-before-pull-request). For why the last step stays with a person, read [human-in-the-loop AI coding](/blog/human-in-the-loop-ai-coding).

Butterneck does not commit, push, or open a pull request, and never merges or deploys. The developer publishes it the way the team already does, or leaves it.

**See it on a running app:** [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed, before connecting a computer.

## What comes next

The next story is the week itself: the page, the screenshot, and the comment that was the real request. After that, the ticket that stays on the board, the person who reported the bug, the words customers keep asking about, and the hand that still decides. The list under this post is the chain. A story joins it when it is written.

## FAQ

### What problem is this story about?

The wait between a small request and the running screen. A sentence like "make the button say Book a call" is a short edit. The week goes to finding the page, passing screenshots, and getting a link back to the person who asked. They often see the result after the carrying is already done, and it is the wrong button.

### Who should look before it ships?

The person who asked. They already know which button they meant. On a Butterneck preview they look at a running copy of the app while the change is still unshipped. Their look means "this is what I asked for." A developer still decides whether it ships.

### Does the look publish the change?

No. The preview is the check. A developer reviews the change and publishes it the way the team already does, or leaves it. Butterneck does not commit, push, or open a pull request, and never merges or deploys.

### What if the first try is the wrong button?

Say so on the same preview. You keep writing until the screen is the one you meant. A turn can be stopped, and that turn's file changes are usually rolled back. If the rollback can't be completed, the chat says so. Nothing goes live until a developer publishes it.

### What is Bubo?

Bubo is Butterneck's bot, the owl in our workshop stories. In the app, you can ask Bubo about any project or message you can already open. Each story is one delay a product team already knows, and Bubo keeps the same order in every one: the person who asked looks, then a developer decides.

### Can Bubo ship the change?

No. Bubo does not commit, push, open a pull request, merge, or deploy. Neither does Butterneck. In the story, Bubo keeps the window shut until a person has looked and a developer decides.

### Where does the edit happen?

On a developer's connected computer, by the coding assistant already signed in there. The preview is a running copy of the app on that connected computer. Each connected computer starts with a chosen list of people who can send requests.

## Try it

[Book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9) and bring one sentence your team has been carrying around. We will put it on a live copy. Or see [pricing](/pricing) and try an example change on the [sample shop](https://app.butterneck.com/trial) before connecting a computer. For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers). For the small changes a live app keeps needing, see [AI software maintenance](/ai-software-maintenance).
`,
};
