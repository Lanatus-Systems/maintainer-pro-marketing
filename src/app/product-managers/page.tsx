import { isAasaanWeb } from "@/lib/brand";
import { notFound } from "next/navigation";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
  webPageJsonLd,
} from "@/lib/schema";
import { appUrl, siteUrl, WALKTHROUGH_URL } from "@/lib/site";

const PAGE_PATH = "/product-managers";
const PAGE_TITLE = "AI for product managers: UI changes on a live preview";
const PAGE_DESCRIPTION =
  "Product managers ask for UI, copy and layout changes in plain words and check them on a live preview of the running app. A developer decides what ships.";

export const metadata = pageMeta({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
});

/** Small UI changes a PM can judge by looking at the screen (same list as the live-preview post). */
const UI_CHANGES = [
  {
    title: "Words on the screen",
    lines: [
      "Button text, labels and headings.",
      "Empty states and error messages.",
      "“Make the button say Book a call.”",
    ],
  },
  {
    title: "Layout and look",
    lines: [
      "Spacing and layout within the existing design system.",
      "Small visual fixes, such as a wrong color or a broken link.",
    ],
  },
  {
    title: "Small additions",
    lines: [
      "A missing field or a small feature on a screen you can open in the preview.",
      "If it is bigger than that, start with a developer.",
    ],
  },
] as const;

const STEPS = [
  {
    n: "01",
    title: "A developer connects the app once",
    lines: [
      "A developer installs a small connector on a computer that already has the project. That computer needs Node.js 22 or newer, and a coding agent already signed in: Grok Build, Claude Code, or Antigravity.",
      "They start the app and choose who can send requests: a list of people, or anyone with the link.",
      "Want it to stay on when your laptop is closed? Connect a cloud machine you keep online as your connected computer, and SSH into your own server when you need to debug.",
    ],
  },
  {
    n: "02",
    title: "You ask on the live app",
    lines: [
      "Open the share link to the running app, go to the screen you mean, and type the change in the chat beside it. You can attach a screenshot.",
      "Or add the label butterneck to a Jira ticket and assign it to a teammate whose Jira account is mapped to a computer that has the project.",
    ],
  },
  {
    n: "03",
    title: "You check it on the preview",
    lines: [
      "The AI coding agent your developer already uses edits the project on the connected developer computer, and the preview updates.",
      "If it is not right yet, say what is still wrong in plain words.",
    ],
  },
  {
    n: "04",
    title: "A developer decides what ships",
    lines: [
      "A developer reads the conversation and the diff in their own tools.",
      "They publish it the way your team already does, or leave it. Butterneck never commits, pushes, opens pull requests, merges or deploys.",
    ],
  },
] as const;

const PM_FAQS = [
  {
    q: "What AI tools let product managers make UI changes without waiting for engineers?",
    lines: [
      "Butterneck is one option for a team that already has a web app. The product manager types the change on a live copy of the app: new wording, a layout fix, a small feature.",
      "The AI coding agent a developer already uses makes the change on the connected developer computer, and the product manager sees it on the live preview.",
      "Nothing goes live on its own. A developer looks once and publishes it the usual way, so the wait is one review instead of a long hand-off.",
    ],
  },
  {
    q: "Does the product manager need to install anything, use git or open pull requests?",
    lines: [
      "No. You ask from a link to a live copy of the app, with nothing to install.",
      "A developer does the one-time setup on a computer that already has the project. Butterneck does not commit, push or open a pull request. A developer reads the diff, then commits it and opens a pull request through your usual review, if your team uses one.",
    ],
  },
  {
    q: "Which changes should a product manager ask for, and which should go to a developer?",
    lines: [
      "Ask for changes you can judge by looking at the screen: copy, labels and button text, empty states and error messages, spacing and layout, and small visual fixes.",
      "Sign-in, permissions, billing, data models and anything security-related should start with an engineer, because they can look right on a preview and still be wrong. A change to a shared component also needs a developer to read the diff, since other screens use it.",
    ],
  },
  {
    q: "Can a Jira ticket start the request?",
    lines: [
      "Yes. Connect Jira Cloud once, add the label butterneck to the ticket, and assign it to a teammate whose Jira account is mapped to a computer that has the project.",
      "A short note and a live preview link go back on the ticket, and you can keep refining the change in plain words. Preview traffic from those copies counts toward your plan; see Pricing.",
    ],
  },
  {
    q: "Can I try it before our developer connects anything?",
    lines: [
      "Yes. Open the sample shop at https://app.butterneck.com/trial, pick an example change or write your own and see it on the screen. You don't need an account.",
      "To ask for changes on your own product, create a workspace, and a developer connects the project.",
    ],
  },
] as const;

export default function ProductManagersPage() {
  // Butterneck-only page: 404 on the AasaanWeb site.
  if (isAasaanWeb) notFound();
  return (
    <main id="content" className="landing">
      <JsonLd data={breadcrumbJsonLd("For product managers", PAGE_PATH)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [organizationJsonLd(), softwareApplicationJsonLd()],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...webPageJsonLd({ name: PAGE_TITLE, description: PAGE_DESCRIPTION, path: PAGE_PATH }),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...faqPageJsonLd(PM_FAQS, siteUrl(PAGE_PATH)),
        }}
      />

      <section className="landing-section">
        <p className="landing-kicker">For product managers</p>
        <h1>Ask for the change on the live app. Check it before anyone ships it.</h1>
        <p className="landing-section-lead">
          Butterneck lets a product manager request a change to your team&apos;s existing web app in plain words, on a
          live copy of the running app. The AI coding agent your developer already uses makes the edit on the connected
          developer computer, the preview updates, and you check it. A developer decides what ships. Butterneck never
          commits, pushes, opens pull requests, merges or deploys.
        </p>
        <div className="landing-cta">
          <a
            href={appUrl("/trial")}
            className="landing-btn primary"
            data-ga-event="trial_click"
            data-ga-location="pm_page"
          >
            Try an example change
          </a>
          <a href={appUrl("/signup")} className="landing-btn" data-ga-location="pm_page">
            Create workspace
          </a>
          <a
            href={WALKTHROUGH_URL}
            className="landing-btn landing-btn-text"
            target="_blank"
            rel="noopener noreferrer"
            data-ga-event="book_walkthrough_click"
            data-ga-location="pm_page"
          >
            Book a walkthrough
          </a>
        </div>
        <p className="landing-quiet landing-trial-note">
          Try an example change on a sample shop, no account needed, before you connect a computer. Your own product
          still needs a connected computer.
        </p>
      </section>

      <section className="landing-section" aria-labelledby="pm-ui-heading">
        <h2 id="pm-ui-heading">AI UI change requests: what you can ask for</h2>
        <p className="landing-section-lead">
          The changes that suit this are the ones you can judge by looking at the screen. The change itself is usually
          small. What takes the week is getting the request to the project: which page, which words, which screenshot.
        </p>
        <div className="landing-grid">
          {UI_CHANGES.map((item) => (
            <article key={item.title} className="card landing-card">
              <h3>{item.title}</h3>
              <ul className="landing-points">
                {item.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section" aria-labelledby="pm-steps-heading">
        <h2 id="pm-steps-heading">How it works for a product manager</h2>
        <ol className="landing-steps">
          {STEPS.map((step) => (
            <li key={step.n} className="card landing-card">
              <span className="landing-step-n">{step.n}</span>
              <h3>{step.title}</h3>
              <ul className="landing-points">
                {step.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="landing-section" aria-labelledby="pm-why-heading">
        <h2 id="pm-why-heading">Why product managers use it</h2>
        <ul className="landing-points">
          <li>You ask where you see the problem, on the running app, instead of describing a screen in a ticket.</li>
          <li>You do the back-and-forth on the preview, not in messages with a developer.</li>
          <li>
            The developer gets a change that the person who asked for it has already checked, and still decides what goes
            live.
          </li>
          <li>You don&apos;t need a dev setup, git or a coding tool of your own.</li>
        </ul>
      </section>

      <section className="landing-section" aria-labelledby="pm-limits-heading">
        <h2 id="pm-limits-heading">What it is not</h2>
        <ul className="landing-points">
          <li>It is not a project-management or task-board tool.</li>
          <li>It is for changes to a web app your team already runs, not for starting a new app.</li>
          <li>
            It does not ship anything on its own. Butterneck never commits, pushes, opens pull requests, merges or deploys.
          </li>
          <li>
            Sign-in, permissions, billing, data models and anything security-related should start with an engineer.
          </li>
        </ul>
      </section>

      <section className="landing-section" aria-labelledby="pm-faq-heading">
        <h2 id="pm-faq-heading">Questions</h2>
        <div className="landing-faq">
          {PM_FAQS.map((item) => (
            <details key={item.q} className="card landing-card">
              <summary>{item.q}</summary>
              <ul className="landing-points">
                {item.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>

      <section className="landing-section" aria-labelledby="pm-more-heading">
        <h2 id="pm-more-heading">Read more</h2>
        <p className="landing-quiet">
          <Link href="/blog/let-product-managers-change-the-app-without-engineering">
            Can product managers change the app without engineering?
          </Link>{" "}
          · <Link href="/blog/should-product-managers-ship-code">Should product managers ship code?</Link>{" "}
          · <Link href="/blog/how-to-write-a-change-request-for-ai">How to write a change request for AI</Link>{" "}
          · <Link href="/blog/ai-change-request-policy-template">AI change request policy template</Link>{" "}
          · <Link href="/blog/live-preview-before-pull-request">Live preview before the PR</Link>{" "}
          · <Link href="/integrations/jira">Jira integration</Link> · <Link href="/pricing">Pricing</Link>
        </p>
      </section>
    </main>
  );
}
