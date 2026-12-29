import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "run-ai-coding-agent-sandbox-on-your-machine",
  title: "How Butterneck runs an AI coding agent in a sandbox on your own machine",
  seoTitle: "AI coding agent sandbox on a connected computer",
  description:
    "Run Grok Build, Claude Code or Antigravity on a developer's computer for AI change requests: folder isolation, .env guardrails, per-turn rollback, preview links.",
  date: "2026-10-27",
  updated: "2026-11-21",
  author: "The Butterneck team",
  tags: ["AI coding agents", "sandbox", "AI agent security", "developer workflow", "preview links", "AI coding governance"],
  cover: {
    src: "/blog/cover-run-ai-coding-agent-sandbox-on-your-machine.png",
    alt: "How Butterneck runs an AI coding agent in a sandbox on your own machine",
    width: 1200,
    height: 630,
  },
  body: `
Butterneck lets a product manager ask for a change on a live copy of an app, and a coding agent makes the edit. The agent does not run on our servers. It runs on a developer's own computer, using the coding CLI that developer already has signed in: Grok Build (\`agent\`), Claude Code (\`claude\`), or Antigravity (\`agy\`).

This post walks through how that works and what the guardrails actually are. Where a guardrail is a prompt instruction rather than a hard block, we say so.

> **How Butterneck runs a coding agent on a developer's connected computer, in short:** The agent runs on the developer's own computer with the CLI already signed in there (Grok Build, Claude Code or Antigravity), one turn at a time, in a folder the developer chooses, such as a git worktree under \`.worktrees/\`. The folder boundary and the always-on \`.env\` ignore list are guardrails (instructions to the agent plus the CLI's workspace setting), not an OS-level sandbox, so keep production secrets off that machine. Each turn's baseline is captured first so a stopped turn can be undone, and there is no code path that pushes, opens a pull request, merges or deploys: the developer decides what ships.

## The pieces

- **The bridge.** A small Node.js daemon (Node 22 or newer) that the developer pairs with their account. It watches the project folders the developer connects, starts the app, and keeps a WebSocket open to the Butterneck server.
- **The chat server.** Runs in-process with the bridge for each connected folder. When a request arrives, it builds a prompt and starts the coding CLI as a child process.
- **The chat widget.** A script embedded on the live preview, so the person asking types next to the screen they mean.

The coding CLI is invoked in non-interactive print mode, one turn at a time. For example, Grok Build's agent is started with \`--print\`, \`--trust\`, \`--force\` and \`--workspace <folder>\`. Claude Code gets \`--print\`, \`--dangerously-skip-permissions\` and its own \`--system-prompt\`. Antigravity runs with \`--mode accept-edits\`, \`--dangerously-skip-permissions\` and \`--add-dir <folder>\`.

Those flags matter. They skip the CLIs\' own permission prompts, because nobody is at the terminal to click "allow". Anthropic\'s own advice for Claude Code in this mode is to "Always run \`--dangerously-skip-permissions\` sessions inside a container, a VM, or the sandbox runtime" ([Claude Code docs](https://code.claude.com/docs/en/sandbox-environments)). Butterneck doesn\'t add that boundary for you, so the guardrails below keep a turn in its lane, and the computer you connect is the real boundary.

## Isolation: one folder per request stream

Each copy (we call it a sandbox) is tied to a folder on the developer's machine. The developer chooses it. It can be:

- an existing project folder,
- a fresh clone of a repository, or
- a git worktree named after the sandbox, created under \`.worktrees/\` inside the chosen repo (the bridge adds \`.worktrees/\` to \`.gitignore\`).

Worktrees are the useful option when a team wants several requests in flight. Each one gets its own checkout and branch, and none of them touch the main working copy.

The agent's working directory is set to that folder. The system prompt includes a mandatory "File access boundaries" section: read and edit only inside the attached folders; never write, move, or delete anything outside them.

To be precise: that boundary is an instruction to the agent, plus the CLI's own workspace setting. It is not an OS-level sandbox like a container or a separate user account. The process runs as the developer.

## Secrets: \`.env\` is always on the ignore list

There is a built-in ignore list that cannot be turned off:

- \`.env\`
- \`.env.*\`
- \`**/.env\`
- \`**/.env.*\`

Teams can add their own globs on top (for example \`config/secrets/\` or \`*.pem\`). The bridge merges the two, drops anything absolute or containing \`..\`, and stores the result next to the sandbox data, not in your project.

The merged list goes into the system prompt: never touch these paths, and refuse the part of a request that needs them. The same matcher (\`isPathAllowed\`) is exported by the CLI package for checks in code.

Same caveat as above: the agent is told not to touch those files. If you need a hard guarantee, keep production secrets off the machine that runs the bridge. That is good practice anyway. The one-page version for a security review is on [Security](/security).

## Every turn can be undone

Before a turn starts, the chat handler captures a baseline of the folder. In a git repo it uses git; otherwise it copies files (skipping \`node_modules\`, \`.git\`, build output, and very large files).

If the person asking or the developer stops the turn, the agent process is aborted and the files are put back to that baseline. In most cases a bad turn does not leave a half-edited project behind. If the restore can't be completed, for example because a changed file was too large to snapshot, the chat says so, and the developer can clean up with their own tools.

## Never merges, never opens a PR, never deploys

There is no code path in the bridge or chat server that pushes, opens a pull request, merges, or deploys. The agent edits files in the folder. That's it.

The system prompt also tells the agent not to run production builds during a chat turn unless the person asking explicitly requests one. The dev server is already running and hot-reloads the edit, and a production build can break the running preview.

What ships is up to the developer. They read the conversation, look at the running app, check the diff in their own tools, and commit and publish the way the team already does. Or they throw it away.

## Preview links without a deploy

The bridge starts the app (it detects the dev command and the port) and the Butterneck server gives it a public share URL. Requests to that URL are relayed over the bridge's WebSocket to the app on the developer's machine. The relay handles hot-reload WebSockets, event streams, and binary files such as office documents.

So the person asking sees the change appear on the same screen they asked from, without a VPN, a staging deploy, or a localhost link. The developer controls who can send requests: a named list, or anyone with the link. Viewers do not need an account.

Why the AI stops here, and who holds each decision, is covered in [human-in-the-loop AI coding](/blog/human-in-the-loop-ai-coding) and the [human-in-the-loop architecture for AI product changes](/blog/human-in-the-loop-architecture-for-ai-product-changes). The person who asked checks the result on [a live preview before the PR](/blog/live-preview-before-pull-request), and your team can set the boundaries with [a policy template for what non-engineers can ask AI to change](/blog/ai-change-request-policy-template).

## What leaves a developer's connected computer

Worth being exact here, because "runs locally" is easy to over-read:

- Source files are edited on a developer's connected computer. Butterneck does not run its own model.
- The coding CLI sends prompts and code context to its own AI provider, the same as when you use it directly. That is governed by your agreement with Grok Build, Anthropic, or Google.
- Preview traffic (the rendered app) passes through the Butterneck server so the share link works.
- Chat messages travel through the Butterneck server to reach the bridge.

**See it before you set anything up:** [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed, before connecting a computer. On your own project, the edit runs on a developer's connected computer. Your team still decides what goes live.

## FAQ

### Is it safe to run an AI coding agent on a developer's laptop?

It depends on what else that laptop can reach. With Butterneck the coding CLI runs as the user who runs the bridge, with its own permission prompts skipped (for example Claude Code with \`--dangerously-skip-permissions\`), so it has that user's access. The folder boundary and the \`.env\` ignore list are instructions, not a hard block. If the laptop holds production secrets or projects you'd rather the agent never saw, connect a dedicated development computer instead. Butterneck never pushes, opens a pull request, merges or deploys, so a developer still decides what ships.

### Does Butterneck run the coding agent on its own servers?

No. The agent runs on a developer's own computer, using the coding CLI already signed in there: Grok Build (\`agent\`), Claude Code (\`claude\`) or Antigravity (\`agy\`). Butterneck does not run its own model. Chat messages and preview traffic do pass through the Butterneck server so the share link works. For the trade-off against tools that run each task in a cloud sandbox, see [why a connected computer instead of a cloud sandbox](/blog/ai-prs-need-an-owner#why-a-connected-computer-instead-of-a-cloud-sandbox).

### Is it a real sandbox?

Each copy is tied to one folder the developer chooses, which can be a git worktree under \`.worktrees/\`. The folder boundary and the \`.env\` ignore list are guardrails: instructions to the agent plus the CLI's workspace setting, not an OS-level sandbox like a container or a separate user account. Keep production secrets off the machine that runs the bridge.

### What if I need a harder boundary than a folder and an ignore list?

Choose the computer you connect with that in mind. Butterneck doesn't add a container or virtual machine of its own: the coding CLI runs as the user who runs the bridge, on that computer. If you want a stronger boundary, connect a dedicated development computer that has the project and a signed-in coding CLI, but no production secrets and no other projects you'd rather the agent never saw. That is the risk OWASP's Secure Coding with AI cheat sheet describes: "Without sandboxing, a compromised agent context has the same privileges as the developer." ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html)). In CSO Online, Marina Moore puts the practical version plainly: "If an available credential helps accomplish the task, the agent uses it." ([CSO Online, Opinion, 12 Nov 2026](https://www.csoonline.com/article/4247458/the-developer-laptop-just-became-production-now-what.html)). So the computer you connect should hold only what you're happy for the agent to use. A container, a VM or Anthropic's sandbox runtime is the kind of boundary Anthropic recommends for sessions without permission prompts. Butterneck doesn't provide one. Butterneck is about who can ask for a change on a live preview and who decides what ships.

### Does Butterneck need a GitHub app or access to our Git host?

No. There is no GitHub, GitLab or Bitbucket app to install, and Butterneck never needs write access to your repository host, because it does not commit, push, open a pull request, merge or deploy. The project is a folder on a developer's connected computer. If a developer sets up a copy from a repository URL, the connector on that computer clones it with the Git access that computer already has. Committing, pushing and opening the pull request stay with the developer, through your team's usual Git process.

### How do you let product managers use Claude Code or Grok Build on the company codebase safely?

There are two routes. If each PM gets their own seat and repository access, treat them like any new engineer: use the admin and sandbox settings your coding tool provides and keep production credentials out of reach. Or keep the coding agent with the developer. In Butterneck the PM asks in a chat on a live preview, and the agent runs on a computer the team connects, in one folder, with \`.env\` files on its ignore list (an instruction, not a hard block), and a stopped turn can be rolled back in most cases. The developer chooses who can send requests, and nothing in Butterneck opens a pull request, merges or deploys, so a developer still decides what ships. The PM doesn't need a coding-assistant seat, the repository or a terminal.

### Can a bad turn be undone?

In most cases, yes. Before each turn the folder's baseline is captured, with git in a git repo or by copying files otherwise. Stopping the turn aborts the agent and puts the files back to that baseline. If the restore can't be completed, the chat says so.

## Try it

Butterneck has a free Starter plan with 100 MB of preview traffic a month, and a one-month Pro trial a workspace owner can start from the Billing page. If your team spends more time relaying small requests than making them, see [pricing](/pricing). For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers).
`,
};
