import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "the-week-between-the-sentence-and-the-project",
  title: "The week between the sentence and the project",
  seoTitle: "The week between the sentence and the project",
  description:
    "A one-line change request turns into a thread: three questions, one screenshot, and a comment that was the real request. Put the sentence on a live preview, let the person who asked look, and a developer decides what ships.",
  date: "2026-12-13",
  updated: "2026-12-15",
  author: "The Butterneck team",
  tags: ["Bubo", "stories", "change requests", "live preview", "human in the loop", "product teams"],
  cover: {
    src: "/blog/cover-the-week-between-the-sentence-and-the-project.png",
    alt: "Butterneck blog cover: The week between the sentence and the project, with Bubo the owl above the title beside a card showing where the week goes.",
    width: 1200,
    height: 630,
  },
  body: `
A product manager types one sentence into a Slack thread. Make the button say Book a call.

The sentence is the first message. It will not be the one that matters. The edit is a few words, and the AI can already make it. The week that follows is spent somewhere else: in the thread, working out what is being asked.

![The sentence is only the first message. The real request is further down the thread.](/blog/bubo-3d.png)

This is the second story from the workshop. Like the first, it is told with Bubo, Butterneck's bot. The [first one](/blog/bubo-and-the-change-that-wanted-to-fly) was about a change that wanted to go live before anyone had looked. This one starts earlier, in the thread, before anyone has opened the project.

> **In short:** Before a small change can be made, someone has to work out which page, which screenshot, and which comment is the real request. That sorting happens in a thread, and it takes days. Put the sentence on a live copy of the app, on the page the person has open. The coding assistant already signed in on a connected developer computer makes the edit. The person who asked looks while it is still unshipped, and a developer decides what ships. Butterneck does not commit, push, or open a pull request, and never merges or deploys.

## Three questions

A developer answers first, in the afternoon. Which page?

The product manager is between meetings. She answers from her phone: the home page. A second developer reads that and asks the next thing. There are two buttons on the home page. The one in the header, or the one in the hero?

A third reply asks whether she means the page people see signed in or signed out. They look the same until you scroll.

Each question is fair. Each one costs half a day, because each answer waits for a person who is somewhere else.

![Three questions, each one fair, each one a half day.](/blog/bubo-3d.png)

## The screenshot

Then a screenshot arrives. It is cropped tight around a button, with the address bar cut off, taken on a laptop with a narrower window than the developer's.

It shows a button. It does not show which page the button lives on, and the same words appear on two pages. A developer opens the project, searches for "Book", and finds three matches. They reply with a file name and a question: is it this one?

The product manager cannot check a file name. She asks to see it. To show it to her, someone has to start the app, find the page, and send it back. The screenshot did its job for the person who took it. It did not do it for the person who had to act on it.

## The comment

On the second day, a sales lead writes a reply, eleven messages down, in answer to nothing in particular.

"Not the hero. The one under the plans. That's where people stop."

That is the real request. It says where, and it says why. It is also the reply nobody is looking at, because the thread has moved on to the screenshot. A developer scrolls up and finds it, or does not.

The change was still a few words. The delay is that the request was scattered across a thread. The sentence is at the top. The page is in the second reply. The button is in a picture. The real one is a comment near the bottom. Somebody has to read all of it and decide what is being asked, and it is usually the developer, who was not in the meeting.

![The real request was a comment eleven replies down, not the one with the screenshot.](/blog/bubo-3d.png)

## The look

The thread answers "which one" by asking people. A running copy of the app answers it by showing them.

Put the sentence on a live copy, on the page the person has open, and "which page" is the page they are on. The coding assistant already signed in on a connected developer computer makes the edit there. The product manager looks, and she can say what the sales lead said: this is the hero button, I meant the one under the plans.

If it is the wrong one, the change is still unshipped. Nothing has been published, reviewed as a release, or explained to a customer. If it is the right one, she says so, and it goes to a developer as one change to decide on, not a thread to interpret.

A look means "this is what I asked for." It does not mean "ship it." A developer still reads the change and decides what goes live.

![The look settles which button. A developer still decides what goes live.](/blog/bubo-3d.png)

## The same order in Butterneck

We make Butterneck, and it is built in this order.

- A person writes the sentence on a live copy of the app, on the page they have open. "Which page" is where they are standing.
- The coding assistant already signed in on a connected developer computer makes the edit. That connected computer already has the project. Nothing is deployed to show the preview.
- The person who asked looks at the running copy and says what is still wrong, before anyone treats it as ready.
- A developer reads the change and decides whether it ships.

The thread can stay for the people who want to talk. What changes is that the question "is this the one?" is answered by looking at the screen. For why the last step stays with a person, read [human-in-the-loop AI coding](/blog/human-in-the-loop-ai-coding). For the preview itself, see [live preview before the pull request](/blog/live-preview-before-pull-request).

Butterneck does not commit, push, or open a pull request, and never merges or deploys. The developer publishes it the way the team already does, or leaves it.

**See it on a running app:** [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed, before connecting a computer.

## What comes next

The next delay is the ticket that stayed on the board. A Jira ticket holds the request, but it still has to be carried over to the project before anyone can look at it. That is story 3, "The ticket that stayed on the board." The list under this post is the chain, and a story joins it when it is written.

## FAQ

### What problem is this story about?

The time it takes to work out what a small request means. A sentence like "make the button say Book a call" is quick to edit. The days go to finding out which page, which screenshot, and which comment in the thread is the real request.

### Do we still need screenshots?

They still help people talk, and help less when it is time to decide. On a Butterneck preview the person writes the request on the running page they have open, so "which page" is already answered. A screenshot only shows a button. The running copy shows the page it lives on.

### Who decides which comment is the real request?

The person who asked. They look at the running copy and say whether it is what they meant. Their look means "this is what I asked for." A developer still decides whether it ships.

### Does the thread go away?

Not necessarily. People can still talk in a thread. What changes is where the request gets checked: on a running copy of the app, by the person who asked, while the change is still unshipped.

### Where does the edit happen?

On a developer's connected computer, by the coding assistant already signed in there. The preview is a running copy of the app on that connected computer. Each connected computer starts with a chosen list of people who can send requests.

### Does Butterneck ship the change?

No. Butterneck does not commit, push, open a pull request, merge, or deploy. A developer publishes it the way the team already does, or leaves it.

## Try it

[Book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9) and bring one sentence your team has been carrying around. We will put it on a live copy. Or see [pricing](/pricing) and try an example change on the [sample shop](https://app.butterneck.com/trial) before connecting a computer. For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers). For the small changes a live app keeps needing, see [AI software maintenance](/ai-software-maintenance).
`,
};
