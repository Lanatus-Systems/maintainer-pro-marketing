import type { BlogPost } from "@/content/blog";

export const post: BlogPost = {
  slug: "ai-prs-need-an-owner",
  title: "The AI PR review bottleneck: why AI pull requests need an owner (2026 data)",
  seoTitle: "AI PR review bottleneck: agentic AI PRs wait 5.3x longer",
  description:
    "LinearB 2026: AI PRs merged within 30 days 32.7% of the time vs 84.4% for manual ones, and agentic PRs wait 5.3x longer for pickup. What a named owner changes.",
  date: "2026-10-27",
  updated: "2026-12-04",
  author: "The Butterneck team",
  tags: [
    "AI code review bottleneck",
    "AI PR review bottleneck",
    "AI pull requests",
    "AI code review tools",
    "AI PR merge rate",
    "code review",
    "LinearB benchmarks",
  ],
  cover: {
    src: "/blog/cover-ai-prs-need-an-owner.png",
    alt: "Butterneck blog cover: Why AI pull requests need an owner — The AI PR review bottleneck.",
    width: 1200,
    height: 630,
  },
  body: `
AI coding agents can now open pull requests faster than teams can review them. Plenty of engineering leads have said this for a while. LinearB's 2026 Software Engineering Benchmarks Report now puts numbers on it, and the report's own explanation is not "the code is bad". It is that nobody owns the PR.

This post goes through what the report found, what it does and doesn't show, and one practical response: make sure every AI-written change has a human owner before it reaches review. We build Butterneck, so we say how it fits near the end. The idea applies whatever tools you use.

> **The AI PR review bottleneck, in short:** In LinearB's 2026 benchmarks, AI PRs merged within 30 days 32.7% of the time against 84.4% for manual PRs, and the report says AI PRs often lack "a natural human owner"; it frames its findings as correlation, not causation. Butterneck's answer is to leave no bot PR to own: it runs on the developer's computer with the coding agent they already use, the person who asked checks a live preview, Butterneck does not commit, push or open a pull request, and a developer decides first what ships.

## What is the AI PR review bottleneck?

AI coding agents now open pull requests faster than people can review them, so the slow step has moved from writing code to reviewing and merging it. In LinearB's 2026 benchmarks, AI PRs merged within 30 days 32.7% of the time, against 84.4% for manual PRs. In a Carnegie Mellon/Stanford study of 196,212 PRs at one company, per-reviewer load roughly doubled as AI PR volume grew.

Key numbers:

- **5.3×:** how much longer Agentic AI PRs waited to be picked up for review than Unassisted PRs, at P75 (LinearB, 2026).
- **105%:** how much longer organizations generating high volumes of AI code wait for a first review than those at the bottom (DX, Q3 2026).
- **89% to 68%:** the fall in the share of PRs with any human review at the company in the Carnegie Mellon/Stanford study.

Each is a correlation, not proof of cause. The sources and their caveats are below.

**Update, 28 October 2026:** On 26 October, Entire, the company led by former GitHub CEO Thomas Dohmke, [launched Trails](https://entire.com/news/entire-launches-an-independent-git-forge-for-agent-human-collaboration), a replacement for the pull request built around the same review bottleneck. Its answer runs the other way from ours: agents generate evals on every push, so line-by-line human review becomes optional, while repositories can still require human approvals and other checks through [Gates](https://docs.entire.com/guides/trails/gates). Butterneck moves the human decision earlier instead: the person who asked sees the change on a live preview, and a developer decides before any PR exists.

**Update, 18 November 2026:** On 17 November, Cognition [launched Devin Bots](https://devin.ai/blog/introducing-devin-bots), persistent agents that lead teams of Devin sessions toward a goal. Its answer to the ownership question is to make the agent the owner: in Cognition's own Android project, the Bot "merged the pull requests that passed CI and Devin Review", 1,134 of them in 44 days, while the engineer sent 183 messages, mostly about things that "needed a human decision", such as a PR that needed a security review. Engineers set what a Bot can access and change, and when releases need approval. Butterneck keeps the decision with a person instead: the person who asked checks the change on a live preview, and a named developer commits it as their own work.

## What LinearB measured

The [2026 Software Engineering Benchmarks Report](https://linearb.io/library/engineering-benchmarks-and-research) covers 8,109,244 pull requests from 4,813 teams and 163,820 active contributors. Most of its benchmarks are aggregated at the 75th percentile (P75). This year it splits PRs into three types: Agentic AI PRs, AI-Assisted PRs, and Unassisted PRs.

Two findings stand out for anyone thinking about the AI code review bottleneck.

**AI PRs merge far less often.** The report's new Acceptance Rate benchmark is the share of PRs merged within 30 days of being created (or moved out of draft). Manual PRs merged at **84.4%**. AI PRs merged at **32.7%**.

**Agentic AI PRs wait much longer to be picked up.** At P75, Agentic AI PRs sat for 1,055 minutes (about **17.6 hours**) before a reviewer opened them. For Unassisted PRs it was 201 minutes (about **3.4 hours**). The report calls that a pickup time "5.3x longer". Once review starts, the gap mostly closes. The report says the review itself is "only somewhat slower".

So the problem isn't mainly that reviews of AI code drag on. It's that AI PRs sit unopened, and most of them never merge.

## "A natural human owner"

LinearB gives several reasons for the gap. AI PRs tend to be larger. Agentic flows are often pointed at low-priority backlog work. Reviewers are more hesitant. The reason that interested us most is ownership:

> "Some of this gap likely stems from unclear ownership: the AI PRs don't typically have a natural human owner whose goal is to get them approved and merged. Without this push, they tend to get ignored and left to rot."

On pickup time, the report also says "there is often no clear owner for the PR who will push to finalize the review and get the PR accepted."

LinearB's own follow-up post puts the same benchmark this way: AI-generated pull requests are accepted at 32.7%, "compared with 84.4% for human-owned ones" ([LinearB, 13 Oct 2026](https://linearb.io/blog/move-prs-to-production)).

That matches how review works in practice. A PR from a teammate comes with a person who answers questions, nudges the reviewer, fixes the nit and gets it over the line. A PR opened by a bot comes with nobody. Reviewers can tell, and it goes to the bottom of the pile.

Pull requests from non-engineers run into the same problem. Anton Zaides, an engineering manager who writes the Manager.dev newsletter, described his first system for reviewing PRs from a designer and a PM as "whoever wants to": "A designer would drop the PR in a Slack channel, hoping someone would pick it up. Mostly, they didn't, and the PRs stayed open and forgotten." His current bet is "pairing each non-dev with a dev who'll be responsible for it" ([Manager.dev, 25 August 2026](https://www.manager.dev/newsletter/when-non-devs-open-prs)).

## Correlation, not causation

LinearB is careful here, and so should we be. The report says plainly that correlation does not indicate causation, and its benchmarks page asks anyone citing the data to "Frame every AI finding as correlation rather than causation."

So the data does not prove that missing ownership causes low merge rates. Size, task priority and reviewer trust all play a part, and the report names each one. What the data does show is a large, consistent gap between AI and manual PRs, and LinearB's own reading that unclear ownership is likely part of it.

That's enough to act on, as long as nobody promises a number.

## More data on the AI PR review bottleneck

LinearB isn't the only source pointing at review and merge rather than writing. Several independent data sets, measured in different ways, show a similar shape.

**CircleCI: more work on branches, less reaching main.** CircleCI's [2026 State of Software Delivery report](https://circleci.com/blog/five-takeaways-2026-software-delivery-report/) analysed more than 28 million CI/CD workflows (September 2025 data). For the median team, feature-branch throughput rose 15% year over year, while throughput on the main branch fell 7%. CircleCI's reading: "Writing code is no longer the constraint. Review, validation, integration, recovery." This is pipeline data, not PR authorship, so it doesn't separate AI-written changes from human ones.

**MSR 2026 study: AI-only review merges less often.** [A study presented at MSR 2026](https://arxiv.org/html/2604.03196) (Chowdhury, Banik, Ferdous and Shamim) looked at 3,109 pull requests from the AIDev dataset of agent-authored PRs on GitHub. Among PRs whose reviews only left comments, without an approval or a change request, those reviewed only by code review agents merged **45.20%** of the time (127 of 281). Those reviewed only by humans merged **68.37%** (804 of 1,176). The agent-only group was also closed unmerged more often: 34.88% against 21.60%.

**Carnegie Mellon/Stanford: review load doubled, and review got thinner.** Researchers at Carnegie Mellon and Stanford [followed 802 developers and 196,212 pull requests](https://arxiv.org/abs/2607.01904) at one mid-sized B2B company under a "2×" AI mandate, from January 2024 to April 2026. Per-capita PRs reached 2.09× the baseline. PR volume grew 3.1× while the pool of reviewers grew 1.5×, so per-reviewer load roughly doubled. The share of PRs with any human review fell from 89% to 68%, while automated AI review rose from about 19% to about 84%. After the mandate, AI-authored PRs took about 22% longer in total cycle time. The authors' summary: the company "handled the queue by routing work around substantive human review, rather than by reviewing each PR any faster." It is one AI-forward company, which the authors say is better read as "an upper bound" than a representative industry average, and the per-PR comparisons are correlational.

**DX: first reviews wait longer where more code is AI-written.** DX's [State of AI Impact in Engineering Q3 report](https://getdx.com/report/state-of-ai-impact-in-engineering-q3-report/) (500+ companies, July to September 2026) found that organizations generating high volumes of AI code "wait 105% longer for a first review than those at the bottom." Median time to first review was 40 minutes where 20 to 40% of code was AI-written and 82 minutes where it was 80% or more. That compares companies with each other at one point in time, not the same teams over time.

**Faros: low vs high AI adoption.** Faros's [AI Engineering Report 2026](https://pages.faros.ai/hubfs/AI_Engineering_Report_2026_The_Acceleration_Whiplash_Faros.pdf) (PDF; 22,000 developers, 4,000 teams, two years of data) compares low and high AI adoption, not one year with the next. Moving from low to high adoption, median time to first PR review was 156.6% higher, median time in PR review 441.5% higher, and PRs merged without any review were up 31.3%.

**Sonar: generated faster than it can be checked.** Sonar's [2027 State of Code Developer Survey](https://www.sonarsource.com/company/press-releases/sonar-releases-2027-developer-survey-report/) (1,026 developers and engineering managers, published 12 November 2026) found that 76% say they generate AI code faster than they can verify it, and 53% spend more time reviewing code than creating it, up from 18% before they adopted AI tools. Only 39% completely agree that AI-generated code is always checked before being committed, even though 94% don't fully trust it. These are survey answers, not measured PR timings.

**Fin: most pull requests drafted by an agent, some approved without a person.** At #mtpcon London 2026, John Moriarty, Product Design Director at Fin (formerly Intercom), said 94% of Fin's pull requests are authored by Claude Code and 19% are auto-approved with no human reviewer, according to [Mind the Product's write-up of the talk](https://www.mindtheproduct.com/how-fin-builds-at-the-edges-when-agents-own-the-middle-john-moriarty-at-mtpcon-london-2026/) (17 August 2026). Fin puts its productivity gain at three times in a year, measured in pull requests per person per month. These are one company's own figures from a conference talk, not a study.

All of them come with the same caveat as LinearB. The MSR study's authors note that correlation does not imply causation, and their data comes from open-source repositories. CircleCI's numbers describe pipelines, not who wrote the code. The Carnegie Mellon/Stanford study covers a single company. DX and Faros are vendor reports that compare teams by how much they use AI, and Sonar's is a vendor survey. Read together, they point the same way: the slow part is getting a change reviewed, trusted and merged, not writing it. None of them measured Butterneck.

**Update, 28 October 2026: Jellyfish.** Jellyfish's [AI Engineering Trends](https://jellyfish.co/ai-engineering-trends/) report (October 2026) shows agents writing a growing share of the code while people still sign off on nearly all of it. At the median company, 28% of merged PRs now involve an agent (58% at leading companies), but only 0.5% merge with AI-only review; lead adopters of that workflow merge 9% with no human review. Over the past year the median company's cost per merged PR fell from $1,202 to $820, and it ended the third quarter at 98% of its first-quarter headcount while spending 3.8x as much per engineer. So humans still own the merge. The useful question is whether that sign-off is a real decision. Butterneck moves it earlier: the person who asked checks the change on a live preview, and a developer decides before there's a PR at all. Jellyfish didn't measure Butterneck either.

**Update, 28 October 2026: GitHub Universe.** GitHub's Octoverse 2026 report says that by September 2026, "more than 40% of pull requests on GitHub started with an agent's first draft, up from 17% in March" ([GitHub](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)). The same day, Copilot approvals became generally available: when an admin turns them on, Copilot can approve a pull request, and "that approval counts toward your repository's required approvals" ([GitHub changelog](https://github.blog/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals)). More of the review can now be done by agents. What an agent can't confirm is whether the change is what the person who asked meant, and that check still needs an owner.

**Update, 29 October 2026: GitLab.** In GitLab's AI Accountability Report (an April 2026 survey of 1,528 DevSecOps professionals, summarised in its [AI-native engineering playbook post](https://about.gitlab.com/blog/redesign-how-your-team-ships-software-with-ai-agents/)), 85% agreed that AI has shifted the bottleneck from writing code to reviewing and validating it, and 78% agreed that existing code review processes were not designed for the scale of code AI tools enable. GitLab's advice starts with diagnosis: "Take one small, real change and trace it from request to production, marking every wait and every handoff." It's a survey of agreement, not measured review times, so read it alongside the data above.

**Update, 29 October 2026: what reviewers say they need.** In a survey of 239 practitioners from 31 countries ([Rahman et al., preprint, 8 October 2026](https://arxiv.org/abs/2610.11179)), 41.8% said they require evidence that a known human will maintain the code, and 32.2% check for an explicit ownership statement; 13.4% said they now review AI-authored PRs last. The authors call missing rationale, validation and ownership "reviewability debt". It's a self-report survey, not measured review times.

**Update, 20 November 2026: Rootly.** Rootly's CTO, Quentin Rousseau, [looked at what a human approval actually records](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request) (17 November 2026). Rootly's main repository merged 2,053 pull requests in October 2026, up from 356 a year earlier. Of the 3,661 PRs merged between 1 August and 5 November, 90.5% were approved without a human review comment, and for 43.3% the last approval was attached to an earlier commit than the PR's final head. These are one company's own figures, not a study. They ask the same question as the Jellyfish numbers: a sign-off only helps if someone checked the change. In Butterneck, the person who asked checks it on a live preview first, and a developer decides before there's a PR.

**Update, 22 November 2026: NBER.** A working paper by Mert Demirer, Leon Musolff and Liyuan Yang, "Writing Code vs. Shipping Code" ([NBER Working Paper 35275](https://www.nber.org/papers/w35275), May 2026, revised September 2026), uses data on more than 500,000 GitHub developers and their AI usage telemetry. Autocomplete, interactive coding agents and autonomous coding agents raised commits by a cumulative 30%, 180% and 240%. But the 240% "falls to 80% for the number of projects, and to 30% for actual releases." The authors read it as "human bottlenecks in the production chain": in [their VoxEU column](https://cepr.org/voxeu/columns/writing-code-versus-shipping-code-productivity-effects-across-generations-ai-coding), "AI-written code still needs to be reviewed, integrated, tested, and released by humans." It's a working paper, not peer reviewed, and it covers public repositories only. Writing got faster. Checking and shipping rose much less, which is the same shape as the data above. For a small product change, one of those checks is "is this what I asked for?", and in Butterneck the person who asked checks it on a live preview before a developer decides. NBER didn't measure Butterneck either.

**Update, 23 November 2026: TestMu AI.** In TestMu AI's [State of AI in Quality Engineering 2026](https://www.testmuai.com/research/state-of-ai-in-quality-engineering/) (published November 2026, from a survey fielded late July to early October 2026), 81% of teams said they have merged AI-written code or tests they didn't fully understand, and 19% do it regularly. Asked how AI-written product code is checked before merge, 55.1% said a person reviews and manually tests it, 14.1% said the coding agent verifies its own work in the app, and 5.4% said there is no check beyond the agent saying it works. The respondents come from TestMu AI's community, mostly testers and QA leads, and the report says the sample leans towards India-based organisations and SaaS companies, so read it as those teams, not the whole industry.

## How teams reduce the AI PR review bottleneck

Faros puts the problem plainly: "the code arriving for review is often not review-ready." You don't need a new tool to start. Some options teams use:

- **Assign a human at creation.** Every agent-opened PR gets a named owner who is expected to drive it to merge or close it.
- **Keep AI changes small.** The report links AI PRs to larger diffs. Small, scoped requests are easier to own and easier to review.
- **Close what nobody wants.** An AI PR with no one pushing for it is a signal. Close it rather than let it rot.
- **Sort changes into review lanes.** Not every change needs the same depth of review. A small, low-risk change (copy, a label, a color) can take a light path, most changes get a standard developer review, and anything touching auth, billing, data or infrastructure gets a deep review. Our [policy template](/blog/ai-change-request-policy-template) has a review-tier table you can adapt.
- **Have the person who asked check the result before review.** If a PM or designer asked for the change, they look at it running and confirm it's what they meant before a developer spends time on the diff. A clear request makes that check easier: see [how to write a change request for an AI coding agent](/blog/how-to-write-a-change-request-for-ai). For what to look at on the running app, see [live preview before the PR](/blog/live-preview-before-pull-request).
- **Agree on what AI should be asked for.** We wrote a [policy template for AI change requests](/blog/ai-change-request-policy-template) that says who can ask, for what, and who decides what ships.

Review isn't the only queue, either. As DevOps.com's Mike Vizard put it on 13 November 2026, "Adding reviewers may clear one handoff without changing who can propose, implement and deliver a feature" ([DevOps.com](https://devops.com/ai-codings-real-bottleneck-isnt-code-review)). Letting the person who asked check the change before review is one way to change who proposes it, without changing who decides what ships.

## Where AI code review tools fit

A common answer to the review bottleneck is more AI: AI code review tools and AI code review agents that comment on a pull request before a human looks at it. On GitHub, for example, Copilot can review pull requests, and Copilot approvals can count toward required approvals if an admin turns them on (they are off by default). These tools can catch issues earlier and shorten the first pass.

**Update, 23 November 2026: AI review in open source.** A preprint from Tilburg University researchers ([Xu, Medappa and Tunc, arXiv 2611.22793](https://arxiv.org/abs/2611.22793), submitted 17 November 2026) uses the 2025 launch of GitHub Copilot's AI reviewer as a natural experiment in open-source repositories. Maintainers first saw a sharp rise in pull requests and in review workload. The AI reviewer made human-written pull requests faster to get through, but "bot PRs take longer to review and merge", and the authors conclude that AI reviewers "aggravate the maintenance burden by encouraging more code contributions via humans and bots." It is a preprint about open-source projects, not company teams.

They don't answer the question the LinearB report raises, though: who owns the change. An AI reviewer can tell you a diff looks fine; it can't tell you the change is what the person asking wanted, or take responsibility for shipping it. That is why we treat AI code review as one input to a developer's review, not a replacement for it. A developer still reviews and decides what ships.

Analysts say the same now that AI review agents can be allowed to approve pull requests. In InfoWorld's report of 24 November 2026, Gartner's Nitish Tyagi said "AI models are inherently non-deterministic, which makes them unsuitable as the sole quality gate." IDC's Deepika Giri recommended restricting automated approvals to low-risk changes, with security scans and CI checks independent of the agent, and said every merge should still have a designated human owner ([InfoWorld, 24 November 2026](https://www.infoworld.com/article/4252505/anthropic-launches-claude-ship-extending-ai-assisted-development-to-pull-request-approvals.html)).

## How Butterneck handles ownership

Butterneck takes a different route: there is no bot PR to own.

A PM, designer or support lead asks for a change on a live preview of the app, or labels a Jira ticket \`butterneck\` and assigns it to a developer whose Jira account is mapped to a computer that has the project. A coding agent the developer already uses (Grok Build, Claude Code or Antigravity) runs on that developer's computer and edits the connected folder. A preview link comes back on the ticket, and the requester can keep refining the change in plain words. See [the Jira integration](/integrations/jira) for the full flow, and [AI change requests for product teams](/blog/ai-change-requests-for-product-teams) for how the requester and the developer split the checks.

Butterneck never opens a pull request, never merges and never deploys. The developer who checked the preview commits the change as their own work and ships it through the team's normal process. So the change has an owner from the start: a named developer who has already looked at it.

To be clear about what we are and aren't claiming:

- We have no data showing that Butterneck changes merge rates or pickup times, and we're not claiming it does.
- The code is still AI-written. The developer still has to review it properly. Ownership doesn't replace review.
- What changes is who is on the hook. It's a person on your team, not a bot account.

The reasoning behind keeping a human at the end is in [why Butterneck never merges](/blog/human-in-the-loop-ai-coding). If PMs are the ones asking, [should product managers ship code?](/blog/should-product-managers-ship-code) covers the review-load side.

## Why a connected computer instead of a cloud sandbox

Many AI coding tools run each task in a cloud sandbox. Butterneck runs the agent on a developer's computer that is connected to your workspace. Both are reasonable choices. Here's the trade-off as we see it.

What you get:

- **No environment setup per ticket.** There's no base image, service list or secrets store to configure for each task. The project already runs on that computer.
- **The real dev setup.** The agent works with the same dependencies, local data and dev server the developer uses every day, and the preview is that running app.
- **The coding agent that's already signed in.** Butterneck doesn't ship its own model. It uses the Grok Build, Claude Code or Antigravity CLI your team already pays for (team or API plans recommended), under that tool's own provider terms.

What it costs:

- **The computer has to be on.** If the connected computer is off or asleep, requests wait and the preview link doesn't load. A cloud sandbox doesn't have that problem. Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug.
- **.env handling is a guardrail, not a hard block.** \`.env\` files and any paths you add are on an ignore list the agent is told to stay out of. That's an instruction to the agent, not an operating-system lock, so keep production secrets off that computer.
- **Code still goes to your AI provider.** The coding CLI sends code context to its provider, the same as when the developer uses it directly. Chat messages and preview traffic go through Butterneck's server so the share link works.

More detail in [how Butterneck runs an AI coding agent in a sandbox on your machine](/blog/run-ai-coding-agent-sandbox-on-your-machine).

## FAQ

### What is the AI PR review bottleneck?

AI coding agents now open pull requests faster than people can review them, so the slow step has moved from writing code to reviewing and merging it. That AI review bottleneck is a queue: the work waits on a person, not on the agent. In LinearB's 2026 benchmarks, AI PRs merged within 30 days 32.7% of the time, against 84.4% for manual PRs.

### How can teams reduce the AI PR review bottleneck?

Give every AI PR a named human owner, keep AI changes small, sort changes into review lanes by risk, and have the person who asked check the result before a developer reviews it. Our [policy template for AI change requests](/blog/ai-change-request-policy-template) includes a review-tier table you can adapt.

### What if one tech lead has to review every AI pull request?

Then that one person's review queue sets the pace for the whole team. Sort changes into review lanes so the lead reads only the risky ones: a small, low-risk change (copy, a label, a color) takes a light path, most changes get a standard developer review, and anything touching auth, billing, data or infrastructure gets the lead's deep review. If a PM or designer asked for the change, have them check it running first, so the "that's not what I meant" round happens before review, not during it. Our [policy template for AI change requests](/blog/ai-change-request-policy-template) has a review-tier table you can adapt.

### Who should own an AI-generated pull request?

A named person on your team, not the agent or a bot account. Make it the developer who started the agent's task or the one who will merge the change, and put their name on the PR. LinearB's 2026 report links part of the AI merge gap to AI PRs lacking "a natural human owner", and in a [2026 survey of 239 practitioners](https://arxiv.org/abs/2610.11179), 41.8% said they require evidence that a known human will maintain the code. In Butterneck there is no bot PR: the developer who checked the preview commits the change as their own work and decides whether to open a PR. If a product manager or designer asked for the change, see [who should review a pull request that a PM or designer made with AI](/blog/how-non-engineers-can-ship-frontend-changes-as-pull-requests).

### Should an AI coding agent merge its own pull request?

It depends on what your team is willing to answer for. If you let an agent merge its own pull requests once checks pass, decide that on purpose. It is already happening: in security vendor BlueFlag's 2026 State of Developer Identity Risk report, "in more than 1 in 5 organizations an autonomous agent has already merged code with no human in the loop" ([BlueFlag, 4 November 2026](https://www.blueflagsecurity.com/newsroom/blueflag-security-expands-agentic-ai-governance-throughout-the-software-development-lifecycle)). On GitHub, Copilot approvals can count toward required approvals if an admin turns them on (they are off by default) ([GitHub changelog](https://github.blog/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals)). If you allow it, write down which kinds of change qualify and which person answers for them; our [policy template for AI change requests](/blog/ai-change-request-policy-template) has a review-tier table for that. Some large teams decide the other way. In Anthropic's article on JPMorganChase's Claude Code rollout, "an automated gate returns a hard pass or halt that the pipeline enforces, so Claude can't sign off on its own work. People stay accountable for every production change" ([Claude, 9 November 2026](https://claude.com/resources/articles/jpmorganchase-expands-claude-code)). On 17 November 2026, GitHub added agent merge for Azure DevOps repositories in the GitHub Copilot app (public preview): you can "turn on agent merge to let an agent fix CI failures and complete the pull request once your Azure DevOps checks and policies pass" ([GitHub Changelog, 17 November 2026](https://github.blog/changelog/2026-11-17-github-copilot-app-microsoft-ignite-releases/)). After you enable it for that pull request, GitHub's docs say "the agent can complete it without a separate confirmation" ([GitHub Docs](https://docs.github.com/en/copilot/how-tos/github-copilot-app/manage-azure-devops-work)).

On 23 November 2026, Anthropic released Claude Ship in beta for GitHub repositories on Claude Team and Enterprise plans. Its Claude Approvals agent applies an approval policy the team writes as a file in the repository, and "Claude can approve routine changes on its own if the policy allows it"; Anthropic recommends starting in observe-only mode ([Claude, 23 November 2026](https://claude.com/resources/articles/introducing-claude-ship)).

Butterneck never merges: it never commits, pushes or opens a pull request, and a developer decides what ships after the person who asked has checked the preview.

### Why do AI pull requests take longer to review?

In LinearB's 2026 data, most of the delay is before review starts. At P75, Agentic AI PRs waited about 17.6 hours to be picked up against about 3.4 hours for Unassisted PRs, while the review itself was only somewhat slower. The report links this to larger diffs, reviewer hesitation and unclear ownership, and it frames these findings as correlation, not causation.

### What is the AI PR merge rate in LinearB's benchmarks?

LinearB measures Acceptance Rate as the share of PRs merged within 30 days. In the 2026 report, manual PRs merged at 84.4% and AI PRs at 32.7%.

### Can LinearB automate pull request routing and reviews?

LinearB says it can. Its workflow automation page says "gitStream approves safe changes, routes the rest to the engineers who know the code and applies your policies on every repo, so reviewers spend their time where it matters." ([LinearB](https://linearb.io/platform/workflow-automations)) Its AI code review page says "LinearB reviews each pull request as it opens, suggests fixes and routes it to the right reviewer, so your engineers only review what needs a person." ([LinearB](https://linearb.io/platform/ai-code-reviews)) Routing decides who looks at a PR and when. It doesn't make anyone own an AI-generated change, which is the gap LinearB's own benchmark report points to. (Pages read 31 December 2026.)

### Do AI code review tools fix the AI PR review bottleneck?

They can speed up the first pass, by commenting on a diff before a person reads it. They don't give the PR an owner. The data above points to ownership, not review speed alone, so a team still needs a person who asked for the change, checks that it does what they meant, and a developer who decides what ships.

### Does Butterneck improve merge rates or pickup time?

We don't have data on that and don't claim it. What Butterneck changes is ownership. It never opens a PR. The developer who checked the preview commits the change as their own work, so the change has a human owner from the start.

### Does Butterneck open pull requests?

No. Butterneck never opens pull requests, never merges and never deploys. The AI edits files in the connected folder. The developer decides whether to commit, open a PR, or throw the change away.

### Why does Butterneck use a connected computer instead of a cloud sandbox?

So there's no environment to set up per ticket, and the agent uses the developer's real dev setup and already-signed-in coding CLI. The trade-off is that the computer has to be on, and \`.env\` handling is a guardrail, not a hard block. Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug.

## Try it

Starter is free, with 100 MB of preview traffic a month. Pro is $9 a month, then $2 per GB after 5 GB, and a workspace owner on Starter can try Pro free for one month. See [pricing](/pricing), or [book a 30-minute demo](https://calendar.app.google/p2McAaz4ZwXBiG5m9) and bring a small change that has been waiting on review. Or try an example change on the [sample shop](https://app.butterneck.com/trial), no account needed. For the PM's side of the flow, step by step, see [Butterneck for product managers](/product-managers).

Source: LinearB, [2026 Software Engineering Benchmarks Report](https://assets.linearb.io/image/upload/v1777392920/resources/LinearB_2026_Software_Engineering_Benchmarks_Report.pdf) (PDF) and [benchmarks page](https://linearb.io/library/engineering-benchmarks-and-research), read on 27 Oct 2026, and [How to move more AI-generated pull requests to production](https://linearb.io/blog/move-prs-to-production) (13 Oct 2026). Figures are as published by LinearB. CircleCI, [5 key takeaways from the 2026 State of Software Delivery](https://circleci.com/blog/five-takeaways-2026-software-delivery-report/), Chowdhury et al., [From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests](https://arxiv.org/html/2604.03196) (MSR 2026), He et al. (Carnegie Mellon / Stanford), [AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise "2×" Mandate](https://arxiv.org/abs/2607.01904) (v4, revised 1 Dec 2026), DX, [State of AI Impact in Engineering: Q3 Report](https://getdx.com/report/state-of-ai-impact-in-engineering-q3-report/) (public summary page), and Faros, [AI Engineering Report 2026: The Acceleration Whiplash](https://pages.faros.ai/hubfs/AI_Engineering_Report_2026_The_Acceleration_Whiplash_Faros.pdf) (PDF), all read on 28 Oct 2026.
`,
};
