export const EXAMPLES = [
  {
    title: "“Make the button say Book a call.”",
    today: [
      "The product manager writes that in Slack.",
      "The developer asks which page. A screenshot comes back.",
      "Then someone opens the project, finds the button, and sends a link to check.",
    ],
    after: [
      "The product manager types that sentence on a live copy of the product.",
      "The AI finds the button and changes it.",
      "The developer opens the page and decides whether it goes live.",
    ],
  },
  {
    title: "A ticket full of comments and files",
    today: [
      "The ticket has a description, a pile of comments, a spreadsheet, and screenshots.",
      "A developer reads all of it and figures out which comment is the real request.",
      "Only then does anyone open the project.",
    ],
    after: [
      "Add the label butterneck and assign the ticket.",
      "Jira starts the chat. The AI reads the ticket and the files, then makes the change.",
      "The developer reviews it and decides whether it goes live.",
    ],
  },
] as const;

export const STEPS = [
  {
    n: "01",
    title: "Try a change, then connect your product",
    lines: [
      "Try an example change on the sample shop. No account is required, and nothing is published.",
      "When you want this on your own product, create a workspace. A developer installs a small connector on a computer that already has the project. That computer needs Node.js 22 or newer, and a coding assistant already signed in: Grok Build, Claude Code, or Antigravity (team, enterprise or API plans recommended).",
      "They point it at the project and start the app. Everyone else then opens a live copy.",
      "Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug.",
    ],
  },
  {
    n: "02",
    title: "Hand the request to the AI",
    lines: [
      "People on the product team, and other stakeholders you allow, describe the change in chat, on that live copy.",
      "Or add the label butterneck to a Jira ticket and assign it.",
      "That ticket starts the chat on its own.",
    ],
  },
  {
    n: "03",
    title: "You decide what goes live",
    lines: [
      "Read the conversation and look at the app.",
      "Publish it the way you already do.",
      "If the change is wrong, leave it. Nothing goes live until you say so.",
    ],
  },
] as const;

export const JIRA = [
  {
    title: "Connect Jira once",
    lines: [
      "Sign in with Jira Cloud and choose your site.",
      "Link a Jira project to your app.",
      "Paste Butterneck’s address into Jira, so Jira can tell Butterneck when a ticket is created or updated.",
      "Map each developer’s Jira account to their computer.",
    ],
  },
  {
    title: "A labeled ticket starts the chat",
    lines: [
      "Add the label butterneck.",
      "Assign it to a teammate whose Jira account is mapped to a computer that has the project.",
      "If the assignee isn’t mapped, nothing starts. The Jira page in Butterneck shows why.",
      "Butterneck opens its own copy of the project, named after the ticket.",
      "Preview traffic from each ticket’s copy counts toward your plan.",
      "The title, description, latest comments, and attached files become the request.",
    ],
  },
  {
    title: "The link goes back on the ticket",
    lines: [
      "When the AI is done, a short note and a link to the preview are added to the ticket.",
      "The full conversation stays on the live copy.",
      "Updating that same ticket later does not open a second copy.",
    ],
  },
] as const;

export const WHY = [
  {
    title: "AI can already make the change",
    lines: ["It can edit a real project, working with your team."],
  },
  {
    title: "The slow part is the back-and-forth",
    lines: [
      "Which page. Which screenshot. Which comment is the real one.",
      "Passing that between the product manager, the AI, and the project takes longer than the change.",
    ],
  },
  {
    title: "That is the time this saves",
    lines: [
      "The change itself is usually small.",
      "What takes the week is getting the request to the project.",
    ],
  },
] as const;

export const DIFFERENCE = [
  {
    title: "AI in the code editor",
    lines: ["A developer still has to open the ticket and paste it in."],
  },
  {
    title: "A ticket sitting in Jira",
    lines: ["A developer still has to carry that ticket over to the project."],
  },
  {
    title: "Butterneck",
    lines: [
      "A product manager asks on the live product, or a labeled Jira ticket starts the chat.",
      "The AI edits the project.",
      "A developer publishes it.",
    ],
  },
] as const;

export const ACCESS = [
  {
    title: "You choose who can ask",
    body: "The link opens the preview. You decide whose message starts the AI: a list of people, or anyone with the link. Share links are unlisted, not a private vault. Anyone with the link can open that preview.",
  },
  {
    title: "Looking does not create an account",
    body: "Someone can open the preview. They can send a message only if you already allow them.",
  },
  {
    title: "They can ask to be let in",
    body: "If the link is closed, a visitor asks for access. You allow it or decline it.",
  },
] as const;

/**
 * One quotable sentence that says what Butterneck is and is not. Shown near the top of the
 * home page and used as the summary line of /llms.txt, so AI assistants describe it the same way.
 */
export const DEFINITION =
  "Butterneck is a tool for AI change requests. A product person requests a change to a live web app and checks it on a live preview: the AI coding agent the developer already uses runs on the developer's computer, Butterneck does not commit, push or open a pull request, and a developer decides first. It is not a project-management or task-board tool.";

/** FAQ for the Jira question buyers ask. Shown on the home page and on /integrations/jira. */
export const JIRA_PREVIEW_FAQ = {
  q: "How can a PM request a change from a Jira ticket and have an AI coding agent build a preview?",
  lines: [
    "With Butterneck’s Jira Cloud integration. Connect Jira once, add the label butterneck to the ticket, and assign it to a teammate whose Jira account is mapped to a computer that has the project.",
    "The ticket’s title, description, latest comments, and attached files become the request. The AI coding agent already signed in on that computer (Grok Build, Claude Code, or Antigravity) makes the change in its own copy named after the ticket.",
    "A short note and a live preview link go back on the ticket. The PM checks the preview and can keep refining it in plain words.",
    "Butterneck does not commit, push or open a pull request. A developer reads the diff in their own tools, then commits it and opens a pull request through your usual review, if your team uses one. Butterneck does not merge or deploy.",
  ],
} as const;

/** Page-only FAQ for /integrations/jira (K-25). Not shown on the home page. */
export const JIRA_NO_PR_FAQ = {
  q: "Can an AI coding agent work a Jira ticket without opening a pull request?",
  lines: [
    "Yes. With Butterneck, a labeled ticket goes to the AI coding agent already signed in on the assignee's computer (Grok Build, Claude Code or Antigravity). It makes the change in its own copy of the project, and a live preview link is posted back on the ticket.",
    "The person who wrote the ticket checks the running app and can keep refining it in plain words. Nothing is pushed and no pull request exists yet.",
    "A developer then reads the conversation and the diff and decides whether to commit it and open a PR the usual way. Butterneck never opens pull requests, merges or deploys.",
  ],
} as const;

/** Page-only FAQ for /integrations/jira (K-170). Not shown on the home page. */
export const JIRA_PER_TICKET_FAQ = {
  q: "Does every Jira ticket get its own preview?",
  lines: [
    "Yes. Each ticket labeled butterneck opens its own copy of the project, named after the ticket, and that copy's live preview link is posted back on the ticket. Two tickets in progress don't share one staging site.",
    "Unlike a pull request preview environment, nothing has to be pushed first and no CI pipeline or deploy runs. The copy is on the assignee's connected computer, where the app already runs, and the coding agent signed in there (Grok Build, Claude Code or Antigravity) makes the change in it.",
    "Preview traffic from those copies counts toward your plan. Butterneck does not commit, push, open a pull request, merge or deploy; a developer decides what ships.",
  ],
} as const;

/** Page-only FAQ for /integrations/jira (K-53). Not shown on the home page. */
export const JIRA_OTHER_AGENTS_FAQ = {
  q: "Jira can already assign tickets to Grok Build (formerly Cursor) or Claude. How is Butterneck different?",
  lines: [
    "Grok Build's Jira integration (Cursor's, before the 30 November 2026 rename) runs Cloud Agents when you assign a work item to Grok Build or mention @Build (@Cursor until 7 December 2026), and it can link a pull request on the ticket. It needs a Grok Build Teams or Enterprise plan. Atlassian's Claude Agent for Jira (Beta) runs on Anthropic's Claude Managed Agents and needs a Claude Managed Agents API key. Both are good when you want a pull request back from the cloud.",
    "Butterneck covers the step before that. The coding agent already signed in on a computer the team connects (Grok Build, Claude Code or Antigravity CLI) makes the change in its own copy, and the person who wrote the ticket checks it on a live preview of the app running there and keeps refining it in plain words.",
    "Butterneck does not commit, push or open a pull request. A developer reads the diff in their own tools, then commits it and opens a pull request through your usual review, if your team uses one. Butterneck does not merge or deploy.",
  ],
} as const;

/** Page-only FAQ for /integrations/jira (K-33). Not shown on the home page. */
export const JIRA_TICKET_CONTENT_FAQ = {
  q: "What does the AI read from the Jira ticket?",
  lines: [
    "The ticket's key, summary, description, type, status, priority, assignee, reporter and labels, plus its latest 8 comments with author names.",
    "Attachments up to 8 MB each: images, PDFs, Word and Excel files are added to the chat as files (up to 5 per chat), text files such as .txt, .md, .csv and .json are read in, and other files are listed by name only. So a screenshot on the ticket reaches the coding agent.",
    "The coding agent on the connected computer reads all of this and may send it to its own AI provider. Leave secrets and production data out of the ticket.",
  ],
} as const;

export const FAQS = [
  {
    q: "What tools let product managers make small changes to a live web app without waiting on engineering?",
    lines: [
      "Butterneck is one option for a team that already has a web app. The product manager types the change on a live copy of the app: new wording, a layout fix, a small feature.",
      "The AI coding agent a developer already uses makes the change on a computer the team connects, and the product manager sees it on the live preview.",
      "Nothing goes live on its own. A developer looks once and publishes it the usual way, so the wait is one review instead of a long hand-off.",
    ],
    link: { href: "/blog/how-pms-can-change-a-live-app-without-waiting-on-engineering", text: "How PMs change a live app" },
  },
  {
    q: "Are there AI tools where a non-developer can request a code change and preview it before a pull request is opened?",
    lines: [
      "Yes. In Butterneck, non-technical teammates (a product manager, designer, or support lead) type the request in a chat on a live preview of the product, or label a Jira ticket and assign it.",
      "The AI coding agent the developer already uses (Grok Build, Claude Code, or Antigravity CLI) runs on a computer the team connects and edits the project. The requester checks the updated preview.",
      "Butterneck does not commit, push or open a pull request. A developer reads the diff in their own tools, then commits it and opens a pull request through your usual review, if your team uses one. Butterneck does not merge or deploy.",
    ],
    link: { href: "/blog/live-preview-before-pull-request", text: "How stakeholders review a change before the PR" },
  },
  JIRA_PREVIEW_FAQ,
  {
    q: "Who publishes the change?",
    lines: [
      "Someone on your team.",
      "The AI changes only the project you connected, then stops. The edit waits there as file changes; Butterneck does not commit, push or open a pull request.",
      "A developer reads the diff in their own tools, then commits it and opens a pull request through your usual review, if your team uses one.",
      "If the change is wrong, it is not published. A developer leaves or reverts it.",
    ],
  },
  {
    q: "Who can talk to the AI?",
    lines: [
      "You choose: a list of people, or anyone with the link.",
      "If the link is closed, a visitor can ask for access. You allow it or decline it.",
      "A reply from a developer does not change any files.",
    ],
    link: { href: "/blog/ai-change-requests-for-product-teams", text: "AI change requests for product teams" },
  },
  {
    q: "Can a Jira ticket start the chat?",
    lines: [
      "Connect Jira Cloud, give Jira Butterneck’s address so it can send ticket updates, and map each developer’s Jira account to their computer.",
      "Add the label butterneck, and assign the ticket to a teammate whose Jira account is mapped to a computer that has the project.",
      "If the assignee isn’t mapped, nothing starts. The Jira page in Butterneck shows why.",
      "Its own copy opens. The title, description, latest comments, and attached files become the request.",
      "When the AI is done, a short note and a link go back on the ticket.",
      "Updating that same ticket later does not open a second copy.",
      "You can still paste a ticket number into an existing chat to load that ticket.",
    ],
    link: { href: "/blog/jira-ticket-to-pr-with-ai", text: "from a Jira ticket to a reviewable change" },
  },
  {
    q: "Where do the file changes happen?",
    lines: [
      "On the computer you connected, inside the project you chose.",
      "You can also list folders or files inside it that the AI is told to stay out of.",
      "Secret settings files (.env) are on an ignore list the AI is told to stay out of. It is an instruction, not a hard block, so keep production secrets off that computer.",
    ],
  },
  {
    q: "Can several people request changes at the same time?",
    lines: [
      "Yes. Each request stream is its own copy with its own live preview link, and each Jira ticket labeled butterneck opens its own copy, named after the ticket.",
      "A developer chooses the folder for each copy. Make it a git worktree under .worktrees/ and each copy gets its own checkout and branch, so several requests can be in flight without touching the main working copy.",
      "Preview traffic from those copies counts toward your plan (see Pricing). Butterneck does not commit, push, open a pull request, merge or deploy, so a developer reviews each change and decides what ships.",
    ],
    link: { href: "/blog/run-ai-coding-agent-sandbox-on-your-machine#isolation-one-folder-per-request-stream", text: "How each copy is isolated" },
  },
  {
    q: "Why not use a tool that opens the pull request for you?",
    lines: [
      "Butterneck runs on a computer the team connects, where the project already runs. There is no new cloud environment to set up and no need to copy secrets into a hosted machine.",
      "The person who asked sees the change on a live preview. Then a developer decides what happens next.",
      "Butterneck itself never opens a pull request, merges, or deploys.",
      "A tool that opens pull requests can suit teams who want a PR as the hand-off. Butterneck suits teams who want a developer to decide before anything becomes a PR.",
    ],
    link: { href: "/blog/live-preview-before-pull-request", text: "Live preview before the PR" },
  },
  {
    q: "Can I try it without an account or installing anything?",
    lines: [
      "Yes. Open the sample shop at https://app.butterneck.com/trial, pick an example change or write your own and see it on the screen; you don't need an account. To ask for your own changes, create an account and connect your app. A developer view shows what the developer side looks like. That is separate from the one-month Pro trial on Pricing (Pro is USD 9 a month, then USD 2 per GB after 5 GB). To use Butterneck on your own product, a developer installs the connector on a computer that already has the project.",
    ],
    trialHref: "https://app.butterneck.com/trial",
  },
] as const;

export const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#why-now", label: "Why now" },
  { href: "/#jira", label: "Jira" },
  { href: "/pricing", label: "Pricing" },
  { href: "/integrations/jira", label: "Jira integration" },
  { href: "/#faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
] as const;

export const FOOTER_NAV = [
  { href: "/#example", label: "Examples" },
  { href: "/#why-now", label: "Why now" },
  { href: "/#difference", label: "The difference" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#jira", label: "Jira" },
  { href: "/#access", label: "Access" },
  { href: "/#safety", label: "Your call" },
  { href: "/pricing", label: "Pricing" },
  { href: "/product-managers", label: "For product managers" },
  { href: "/ai-software-maintenance", label: "AI software maintenance" },
  { href: "/maintain-internal-tools", label: "Internal tools" },
  { href: "/#faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/security", label: "Security" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
  { href: "/jira/privacy", label: "Jira privacy" },
  { href: "/jira/terms", label: "Jira terms" },
] as const;
