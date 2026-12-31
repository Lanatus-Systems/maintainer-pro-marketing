import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "how-non-engineers-can-ship-frontend-changes-as-pull-requests",
  title: "How to let non-engineers ship frontend changes as pull requests",
  seoTitle: "How to let non-engineers ship frontend changes as PRs",
  description: "How to let non-engineers ship frontend changes as pull requests: protect main, require a review, add CODEOWNERS, or have them check a live preview first.",
  date: "2026-11-03",
  updated: "2026-12-07",
  author: "The Butterneck team",
  tags: ["pull requests", "non-developers", "answer", "designers"],
  cover: {
    src: "/blog/cover-live-preview-before-pull-request.png",
    alt: "Butterneck blog cover: Live preview before the PR. The requester checks it is what they meant, then the developer decides what ships",
    width: 1200,
    height: 630,
  },
  body: `
**Short answer:** have the non-engineer make and check the change on a live preview first, then let a developer turn the result into the pull request. The PR stays a code review step owned by someone who can read code. The non-engineer's job is to confirm the change looks and reads right before that PR exists. To make sure nothing reaches main without that review, protect the main branch, require an approving review, and add a CODEOWNERS file so the right developer is asked (details in the FAQ below).

## Why not let them open the PR directly?

Some tools do open a PR for a PM or designer. That can work. But a PR is a poor place to iterate on small visual tweaks, and someone still has to own the code it contains. See [AI PRs need an owner](/blog/ai-prs-need-an-owner).

TJ describes what happens on many teams in [Design Engineering Has a Handoff Problem](https://southleft.substack.com/p/design-engineering-has-a-handoff) (14 November 2026): designers' AI-generated pull requests land with engineers, and "The work didn’t go away. It turned into a stack of pull requests that somebody has to review."

Some design leaders go further and train designers to work in production code. David Siren Eisner, VP of Product Design at Datadog, makes that case in [an interview with Rosenfeld Media](https://rosenfeldmedia.com/from-designing-to-building-the-rise-of-product-design-engineering-with-david-siren-eisner/) about his book *Product Design Engineering*, due from Rosenfeld Media in November 2026. Even he says "the goal is not to turn every designer into an engineer." Intercom's design team made the same move in 2025: designers fix UI issues in their own local environment, and the fix ships "after an Engineer has approved a quick code review", as [Intercom's design leaders describe it](https://ideas.fin.ai/p/intercoms-3-point-framework-for-ai). For designers who don't want to own a branch, the workflow below keeps the pull request with a developer.

The other cost is setup. Adam Gardner, Director of Product at Backstroke, wrote in March 2026 about shipping his first pull request as a PM. Getting the app running on his machine "meant installing and configuring somewhere around a dozen tools I'd never heard of, getting access to five or six different systems", and "without Brian, I wouldn't have gotten through it" (Brian is Backstroke's CTO). His team later built a single command that starts the whole stack, and engineers still review and merge what he pushes ([I'm Just a PM (Who Shipped to Production)](https://www.backstroke.com/blog/just-a-pm-who-shipped-to-production)). He calls the setup "a one-time cost", and for a PM who wants to own branches it can be worth paying. In the workflow below, only the computer a developer connects has to run the app; the person asking opens a share link to it.

## A workflow that works

1. A developer connects a computer where the app already runs.
2. The designer, PM or support lead opens a share link to the running app and types the change: "make this button say Start free", "move the price above the fold".
3. The team's own coding agent edits the project on that computer. The preview updates on the same link.
4. They check it and ask for tweaks until it's right.
5. The developer reviews the diff in their own tools, then commits and opens the pull request. From there it goes through normal review and deploy.

This is how [Butterneck](/) works. Butterneck itself does not commit, push or open the pull request; the developer does.

**See it before you set anything up:** [try an example change on a sample shop](https://app.butterneck.com/trial), no account needed, before connecting a computer. On your own project, the edit runs on a developer's connected computer. Your team still decides what goes live.

## What the developer checks before opening the PR

The person who asked has already checked how the change looks. The developer's review is about the code:

- **Scope.** The files that changed match the request. The developer sees the conversation, and each request carries the page URL and route the person had open.
- **Nothing out of bounds.** No edits to sign-in, billing, data or build config unless your team agreed to it (see the list below).
- **Your usual checks.** Build, tests and lint run the way they always do before the commit.
- **A clean undo.** If a turn goes wrong while it's running, stopping it puts the files back to the baseline captured before that turn, in most cases. After that, your own git tools apply. See [how Butterneck runs the coding agent in a sandbox](/blog/run-ai-coding-agent-sandbox-on-your-machine).

Then the developer commits and opens the pull request, and your normal code review and branch rules apply.

## Which frontend changes to start with

Start with changes the person asking can judge by looking at the screen:

- Copy, labels, headings, button text and help text.
- Spacing, alignment and layout inside your existing design system.
- Small visual fixes: a wrong color, a broken link, a missing hover state.

Alan, the health insurer, started there too. After getting everyone set up to run the product locally, and standardizing how they used Grok Build (formerly Cursor), its team began "with small text changes, layout tweaks, and quality improvements", and two quarters later "283 pull requests from non-engineers were shipped at Alan" ([Everyone can build](https://alan.com/en/blog/discover-alan/a/everyone-can-build), published 28 November 2025).

Ralf Chille, a product designer at Babbel, where product designers now design directly in the app's code with Claude Code, proposes starting designer pull requests in the same place: "Only presentational changes qualify: UI built from design-system components and tokens, with no changes to data, state or APIs. Everything else stays with engineering." He also writes that "Engineers are right to push back on becoming reviewers of code a designer prompted" ([We moved design into the repo](https://medium.com/@ralfchille/we-moved-design-into-the-repo-the-hard-part-wasnt-the-tooling-938406febbaa), 16 November 2026). Having the person who asked check the change on a preview first means the developer reviews a change that already does what was meant.

Joshua Buckner of Monaco's engineering team says the guardrails come first: domain experts such as a UI engineer define the patterns and primitive abstractions used throughout the codebase, "and then you'll be able to scale that expertise by allowing non-experts to contribute on top of them." At Monaco, "Designers and PM's are writing production code where it makes sense to leverage their non-technical skills" ([Scaling Engineering Contributions](https://www.monaco.com/blog/scaling-engineering-contributions), 13 August 2026).

Be careful with visual bugs whose cause isn't on the screen. Plotly's engineering team found bug fixes "have not been a good fit" for designers working with an LLM: a text box border that looked too thin was really being cut off, and the right fix was the spacing around it ([Plotly](https://plotly.com/blog/what-i-learned-integrating-designers-wielding-llms-into-our-codebase/), October 2025). If the fix isn't obvious from looking, hand it to the developer.

Keep these with an engineer from the start, even when they look small: sign-in and permissions, billing and pricing logic, data and migrations, APIs other teams depend on, and build or deploy config. Our [policy template for AI change requests](/blog/ai-change-request-policy-template) has the full list, and the [pilot proposal](/blog/pm-change-request-pilot-proposal) shows how to agree on it with your engineering lead.

## What makes this go smoothly

- For four companies that already do this, see [who lets non-engineers ship](/blog/who-lets-non-engineers-ship): how Atlassian, Nash, Fieldguide and Carcará let non-engineers ship with engineers involved, from their own posts.
- Read [why a live preview before the pull request](/blog/live-preview-before-pull-request) helps reviewers.
- For other tools that do open PRs for non-developers, see [AI tools that let non-developers change an existing web app](/blog/tools-for-non-developers-to-change-an-existing-app).

## FAQ

### Can designers make UI changes to the live app without an engineer?

Up to the last step, yes. A designer can ask for a copy, spacing, color or layout change on a live copy of the app and check it on the screen they mean, without waiting for an engineer. The production app only changes when a developer reviews the diff and ships it. Keep it to changes inside your existing design system; new features still start with design and scoping. The [AI change request policy template](/blog/ai-change-request-policy-template) lists what designers and PMs can ask for directly.

### Can designers prototype in the real codebase instead of Figma?

For changes to screens that already exist, yes. The designer opens the share link to the running app and asks for the change in plain words. The team's coding agent edits the real project on a developer's connected computer, and the preview updates on the same link, so what they hand over is a working version in the app's own code, not a mockup. Nothing reaches production until a developer reviews the diff and ships it, and a version nobody wants is simply discarded. New flows and features still start with design and scoping. Jacquelyn Halpern, who works on product design and AI at Salesforce Trailhead, describes the same shift: she writes, "We're using the code and components that underpin the product to build our prototypes", and "Designers are starting to create PRs for review that then get merged into production" ([From Prototype to Pull Request](https://uxmag.com/articles/from-prototype-to-pull-request), UX Magazine, 18 November 2026).

### Can designers use this to pay down design debt?

For the small items on the list, yes. Design debt is the gap between the app as built and its design system: a hardcoded color where a token belongs, spacing set by eye, an error state that looks different on every form. Most of those are the changes in "Which frontend changes to start with" above. A designer opens the share link to the running app, types the fix in the chat (for example, "use our spacing token on this row instead of 14px") and checks it on the screen they mean. A developer then reads the diff, which is also where they confirm the fix uses the existing token rather than adding another hardcoded value, and ships it the usual way or drops it. Changes to a shared component other teams rely on, and anything that needs a flow redesigned, start with an engineer. Butterneck doesn't commit, push or open a pull request.

### What GitHub access does a PM or designer need to open a pull request?

To push a branch in your repository, they need GitHub's [Write role](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization), which GitHub describes as "Recommended for contributors who actively push to your project". Read and Triage can't push. Pair Write with the main-branch rules below, so their branch still reaches main only through a reviewed pull request. With Butterneck, the person who asks doesn't need repository access: they type the change in a chat on a share link to the running app, and the developer who checks it commits it.

### Can a designer open the pull request themselves?

They can if your Git setup allows it, but with Butterneck the developer opens it after reviewing the change. Butterneck doesn't open PRs.

### Who should review a pull request that a PM or designer made with AI?

A developer who owns the code it touches, not the person who asked. The requester checks that the change is what they meant, on the preview. The developer checks whether it is safe to ship: shared components, tests, translations, and anything near sign-in, billing or data. In Butterneck that developer reads the diff in their own tools, then commits it and opens a pull request through your usual review, if your team uses one, so the pull request starts with an owner who can answer questions about it. Butterneck doesn't commit, push, open a pull request, merge or deploy. More on ownership in [why AI pull requests need an owner](/blog/ai-prs-need-an-owner).

### How do we make sure a non-engineer's change can't reach main without review?

Use your Git host's rules. Protect the main branch so changes only land through a pull request with an approving review, and add a CODEOWNERS file so the right developer is asked to review the frontend files. GitHub documents both: [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) and [code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners). Turn on "Require review from Code Owners" as well, so the owner's approval is required, not just requested, and give an engineer the \`.github/\` folder in CODEOWNERS. GitHub's code owners page says: "To protect a repository fully against unauthorized changes, you also need to define an owner for the CODEOWNERS file itself." On a private repository these rules need a paid GitHub plan: GitHub Free offers protected branches only on public repositories. If commits can still be added after someone approves, also turn on "Dismiss stale pull request approvals when new commits are pushed", so a later commit needs a fresh approval. GitHub's [rules documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) says that if you're concerned about unapproved content being added to approved pull requests, "it is safer to dismiss stale reviews". Check that those rules are actually on: BlueFlag, a security vendor, found that "4 in 10 repositories leave their main branch unprotected, so any change can ship with no review" (measured from production data across a representative subset of large enterprises; [BlueFlag, 3 November 2026](https://www.blueflagsecurity.com/blog/the-blind-spot-in-the-sdlc)). Monzo, which says it is "enabling designers to ship small, well-scoped changes in production code", states: "Code review is mandatory and deployment remains with engineers who have completed the required safety checks" ([Monzo, 20 March 2026](https://monzo.com/blog/how-Monzo-Designers-are-shipping-safer-faster-product-improvements)). Butterneck works inside those rules: it edits files on the developer's connected computer and stops. It does not commit, push or open a pull request, so the developer's own branch, review and checks stay the only path to production.

### Does the code have to be on GitHub?

No. Butterneck works on a project folder that runs on the developer's computer. Where the PR goes is up to your team.

### Is there a free plan?

Yes. Starter is free, with 100 MB of preview traffic a month. Pro is USD 9 a month, then USD 2 per GB after 5 GB. See [pricing](/pricing). For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers).
`,
};
