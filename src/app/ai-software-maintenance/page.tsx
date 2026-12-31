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

const PAGE_PATH = "/ai-software-maintenance";
const PAGE_TITLE = "AI software maintenance: small changes to a live app";
const PAGE_DESCRIPTION =
  "For the small changes a live app keeps needing: teammates ask in plain words, check a live preview, and a developer decides what ships. Not a monitoring tool.";

export const metadata = pageMeta({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
});

/** The part of maintenance Butterneck covers: changes someone can judge by looking at a screen. */
const FITS = [
  {
    title: "Text and labels",
    lines: [
      "Wording that confuses customers, button text, headings and labels.",
      "Empty states and error messages.",
    ],
  },
  {
    title: "Small UI fixes",
    lines: [
      "Spacing and layout within the existing design system.",
      "A wrong color, a cut-off label, a broken link.",
    ],
  },
  {
    title: "On-screen behavior",
    lines: [
      "A bug you can see on a screen you can open in the preview, such as a total that is wrong on that page.",
      "A missing field or a small feature on an existing screen.",
    ],
  },
] as const;

/** What Butterneck is not, so the page does not attract the wrong buyer. */
const NOT = [
  {
    title: "Not a monitoring or alerting tool",
    body: "It does not watch your app, detect errors or open incidents. Work starts only when a person asks, in the chat on the live preview or by labeling a Jira ticket.",
  },
  {
    title: "Not a dependency-upgrade or patching tool",
    body: "It does not scan for outdated packages or apply updates on a schedule. It makes the change someone asked for.",
  },
  {
    title: "Not a legacy-migration tool",
    body: "Data models, migrations and anything that deletes data start with an engineer, not with a request on a preview.",
  },
  {
    title: "Not autonomous",
    body: "Butterneck never commits, pushes, opens pull requests, merges or deploys. A developer decides what ships.",
  },
  {
    title: "Not a project-management or task-board tool",
    body: "Keep your backlog where it is. A labeled Jira ticket can start a request.",
  },
] as const;

const FLOW = [
  {
    n: "01",
    title: "Someone notices",
    lines: [
      "A product manager, designer or support lead sees something on the live app that needs to change.",
    ],
  },
  {
    n: "02",
    title: "They ask on the running app",
    lines: [
      "They open the share link to a live copy of the app, go to that screen, and describe what they saw, what they expected and where. A screenshot helps.",
      "Or they add the label butterneck to a Jira ticket and assign it to a teammate whose Jira account is mapped to a computer that has the project.",
    ],
  },
  {
    n: "03",
    title: "The person who asked checks it",
    lines: [
      "The AI coding agent your developer already uses edits the project on the connected developer computer, and the preview updates.",
      "The person who asked looks at the same screen and says whether it is right, or what is still wrong.",
    ],
  },
  {
    n: "04",
    title: "A developer decides",
    lines: [
      "A developer reads the conversation and the diff in their own tools, then publishes it the way your team already does, or leaves it.",
    ],
  },
] as const;

const MAINTENANCE_FAQS = [
  {
    q: "Is Butterneck an AI software maintenance tool?",
    lines: [
      "For one part of maintenance: the ongoing small changes to a web app your team already runs, such as wording, labels, layout and on-screen bugs, asked for in plain words and checked on a live preview.",
      "It is not a monitoring, dependency-upgrade or legacy-migration tool, and it never commits, pushes, opens pull requests, merges or deploys. A developer decides what ships.",
    ],
  },
  {
    q: "Does Butterneck update dependencies or patch our app on its own?",
    lines: [
      "No. Nothing starts until a person asks, in the chat on the live preview or by labeling a Jira ticket.",
      "The AI coding agent makes the change that was asked for, on the connected developer computer. Nothing ships until a developer reviews it.",
    ],
  },
  {
    q: "Which bugs can someone fix this way?",
    lines: [
      "Bugs you can see on a screen you can open in the preview: a broken link, a cut-off label, a wrong heading, a total that is wrong on that page. The person who reported it can look at the same screen after the fix and say whether the problem is gone.",
      "If the cause isn't on a screen you can open in the preview (data from another system, payments, permissions, something that only happens sometimes), leave it to a developer.",
    ],
  },
  {
    q: "Can several maintenance requests run at the same time?",
    lines: [
      "Yes. Each request stream is its own copy with its own live preview link, and each Jira ticket labeled butterneck opens its own copy, named after the ticket. Preview traffic from those copies counts toward your plan; see Pricing.",
    ],
  },
  {
    q: "Can I see it before connecting our app?",
    lines: [
      "Yes. Open the sample shop at https://app.butterneck.com/trial, pick an example change or write your own and see it on the screen. You don't need an account.",
    ],
  },
] as const;

export default function AiSoftwareMaintenancePage() {
  // Butterneck-only page: 404 on the AasaanWeb site.
  if (isAasaanWeb) notFound();
  return (
    <main id="content" className="landing">
      <JsonLd data={breadcrumbJsonLd("AI software maintenance", PAGE_PATH)} />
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
          ...faqPageJsonLd(MAINTENANCE_FAQS, siteUrl(PAGE_PATH)),
        }}
      />

      <section className="landing-section">
        <p className="landing-kicker">AI software maintenance</p>
        <h1>The small changes a live app keeps needing, checked on a live preview</h1>
        <p className="landing-section-lead">
          After launch, a lot of the work on an app is small: a label customers misread, a broken link, a heading that is
          wrong on one page. Butterneck covers that part of software maintenance. A product manager, designer or support
          lead asks for the change in plain words on a live copy of the running app. The AI coding agent your developer
          already uses edits the project on the connected developer computer, and the person who asked checks the preview.
          A developer decides what ships. Butterneck never commits, pushes, opens pull requests, merges or deploys.
        </p>
        <div className="landing-cta">
          <a
            href={appUrl("/trial")}
            className="landing-btn primary"
            data-ga-event="trial_click"
            data-ga-location="maintenance_page"
          >
            Try an example change
          </a>
          <a href={appUrl("/signup")} className="landing-btn" data-ga-location="maintenance_page">
            Create workspace
          </a>
          <a
            href={WALKTHROUGH_URL}
            className="landing-btn landing-btn-text"
            target="_blank"
            rel="noopener noreferrer"
            data-ga-event="book_walkthrough_click"
            data-ga-location="maintenance_page"
          >
            Book a walkthrough
          </a>
        </div>
        <p className="landing-quiet landing-trial-note">
          Try an example change on a sample shop, no account needed, before you connect a computer. Your own app still
          needs a connected computer.
        </p>
      </section>

      <section className="landing-section" aria-labelledby="mt-fits-heading">
        <h2 id="mt-fits-heading">Which maintenance work fits</h2>
        <p className="landing-section-lead">
          Changes the person who asked can judge by looking at the screen. The change itself is usually small; the slow part
          is getting the request to the project.
        </p>
        <div className="landing-grid">
          {FITS.map((item) => (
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

      <section className="landing-section landing-safety" aria-labelledby="mt-not-heading">
        <div>
          <p className="landing-kicker">Scope</p>
          <h2 id="mt-not-heading">What Butterneck is not</h2>
          <p className="landing-section-lead">
            &ldquo;Software maintenance&rdquo; also covers work Butterneck does not do. If you need one of these, it is the
            wrong tool.
          </p>
        </div>
        <ul className="landing-safety-list">
          {NOT.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.body}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="landing-section" aria-labelledby="mt-flow-heading">
        <h2 id="mt-flow-heading">How a maintenance request moves</h2>
        <ol className="landing-steps">
          {FLOW.map((step) => (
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

      <section className="landing-section" aria-labelledby="mt-eng-heading">
        <h2 id="mt-eng-heading">What stays with a developer</h2>
        <ul className="landing-points">
          <li>
            Sign-in, permissions, billing, data models and anything security-related. They can look right on a preview and
            still be wrong.
          </li>
          <li>Changes to a shared component or style, since other screens use it.</li>
          <li>Bugs whose cause isn&apos;t on a screen you can open in the preview.</li>
          <li>The decision to ship. Until a developer publishes it, the change is not live.</li>
        </ul>
      </section>

      <section className="landing-section" aria-labelledby="mt-faq-heading">
        <h2 id="mt-faq-heading">Questions</h2>
        <div className="landing-faq">
          {MAINTENANCE_FAQS.map((item) => (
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

      <section className="landing-section" aria-labelledby="mt-more-heading">
        <h2 id="mt-more-heading">Read more</h2>
        <p className="landing-quiet">
          <Link href="/blog/reporter-checks-the-fix">Let the person who reported a bug check the fix</Link>{" "}
          · <Link href="/blog/live-preview-before-pull-request">Live preview before the PR</Link>{" "}
          · <Link href="/blog/ai-change-request-policy-template">AI change request policy template</Link>{" "}
          · <Link href="/blog/human-in-the-loop-ai-coding">Human-in-the-loop AI coding</Link>{" "}
          · <Link href="/integrations/jira">Jira integration</Link> · <Link href="/pricing">Pricing</Link>{" "}
          · <Link href="/maintain-internal-tools">Maintain the internal tools your team built</Link>
        </p>
      </section>
    </main>
  );
}
