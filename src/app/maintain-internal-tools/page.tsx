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

const PAGE_PATH = "/maintain-internal-tools";
const PAGE_TITLE = "Maintain the internal tools your team built, with AI";
const PAGE_DESCRIPTION =
  "Ops, finance, support and PMs ask for small changes to internal tools built as code, and check a live preview. A developer decides what ships.";

export const metadata = pageMeta({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
});

const FLOW = [
  {
    n: "01",
    title: "A developer connects the internal tool once",
    lines: [
      "A developer installs a small connector on a computer that already has the project, starts the tool, and chooses who can send requests: a list of people, or anyone with the link.",
    ],
  },
  {
    n: "02",
    title: "The person who uses the tool asks",
    lines: [
      "Someone in ops, finance, support or product opens the share link to a live copy of the tool and goes to the screen they mean. They describe what they saw, what they expected and where, in plain words. A screenshot helps. Requesters do not need to install anything or use git. Or, if your team uses Jira Cloud, they add the label butterneck to a Jira ticket.",
    ],
  },
  {
    n: "03",
    title: "The AI coding agent makes the edit",
    lines: [
      "The AI coding agent your developer already uses edits the project on the connected developer computer, and the preview updates.",
    ],
  },
  {
    n: "04",
    title: "The person who asked checks it",
    lines: ["They look at the same screen on the preview and say whether it is right, or what is still wrong."],
  },
  {
    n: "05",
    title: "A developer decides",
    lines: [
      "A developer reads the conversation and the diff in their own tools, then publishes it the way your team already does, or leaves it. Until a developer publishes it, the change is not live.",
    ],
  },
] as const;

/** Changes the person who asked can judge by looking at the screen. */
const FITS = [
  {
    title: "Text and labels",
    body: "wording that confuses the people using the tool, button text, headings, labels, empty states and error messages.",
  },
  {
    title: "Small UI fixes",
    body: "spacing and layout within the existing design, a wrong color, a cut-off label, a broken link.",
  },
  {
    title: "On-screen behavior",
    body: "a bug you can see on a screen you can open in the preview, such as a total that is wrong on that page, a missing field, or a small feature on an existing screen.",
  },
] as const;

const NOT = [
  {
    title: "Not for tools built on no-code or low-code platforms.",
    body: "It is for internal tools built as code in a repository.",
  },
  {
    title: "Not a tool for building a new internal tool.",
    body: "It is for changes to a tool your team already runs.",
  },
  {
    title: "Not a monitoring, dependency-upgrade or legacy-migration tool.",
    body: "Work starts only when a person asks.",
  },
  {
    title: "Not autonomous.",
    body: "Butterneck never commits, pushes, opens pull requests, merges or deploys. A developer decides what ships.",
  },
] as const;

const INTERNAL_TOOLS_FAQS = [
  {
    q: "Can non-developers ask for changes to an internal tool?",
    lines: [
      "Yes, for changes they can judge by looking at the screen, such as wording, labels, layout and on-screen bugs. They ask from a link to a live copy of the tool, with nothing to install. A developer reviews the change and decides what ships.",
    ],
  },
  {
    q: "Does this work with internal tools built on no-code platforms?",
    lines: [
      "No. Butterneck is for internal tools built as code in a repository that a developer connects. Tools built on no-code platforms are maintained inside those platforms.",
    ],
  },
  {
    q: "Who decides what goes live on our internal tool?",
    lines: [
      "A developer. A developer reads the conversation and the diff in their own tools, then publishes it the way your team already does, or leaves it. Butterneck never commits, pushes, opens pull requests, merges or deploys.",
    ],
  },
  {
    q: "Can several teams ask for changes at the same time?",
    lines: [
      "Yes. Each request stream is its own copy with its own live preview link, and each Jira ticket labeled butterneck opens its own copy, named after the ticket. Preview traffic from those copies counts toward your plan; see Pricing.",
    ],
  },
  {
    q: "Can we see it before connecting an internal tool?",
    lines: [
      "Yes. Open the sample shop at https://app.butterneck.com/trial, pick an example change or write your own and see it on the screen. You don't need an account. Your own tool still needs a connected computer.",
    ],
  },
] as const;

export default function MaintainInternalToolsPage() {
  // Butterneck-only page: 404 on the AasaanWeb site.
  if (isAasaanWeb) notFound();
  return (
    <main id="content" className="landing">
      <JsonLd data={breadcrumbJsonLd("Maintain internal tools", PAGE_PATH)} />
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
          ...faqPageJsonLd(INTERNAL_TOOLS_FAQS, siteUrl(PAGE_PATH)),
        }}
      />

      <section className="landing-section">
        <p className="landing-kicker">Internal tools</p>
        <h1>Maintain the internal tools your team built</h1>
        <p className="landing-section-lead">
          Companies are building more of their own tools, and every one of those tools keeps needing small changes. A
          label the ops team misreads, a filter that is missing from a finance report screen, a status that shows the
          wrong word to support. Butterneck lets the people who use the tool ask for that change in plain words, on a live
          copy of the running tool. The AI coding agent your developer already uses edits the project on the connected
          developer computer, and the person who asked checks the preview. A developer decides what ships. Butterneck never
          commits, pushes, opens pull requests, merges or deploys.
        </p>
        <p className="landing-section-lead">
          This is for internal tools built as code in a repository that a developer on your team maintains.
        </p>
        <div className="landing-cta">
          <a
            href={appUrl("/trial")}
            className="landing-btn primary"
            data-ga-event="trial_click"
            data-ga-location="internal_tools_page"
          >
            Try an example change
          </a>
          <a href={appUrl("/signup")} className="landing-btn" data-ga-location="internal_tools_page">
            Create workspace
          </a>
          <a
            href={WALKTHROUGH_URL}
            className="landing-btn landing-btn-text"
            target="_blank"
            rel="noopener noreferrer"
            data-ga-event="book_walkthrough_click"
            data-ga-location="internal_tools_page"
          >
            Book a walkthrough
          </a>
        </div>
        <p className="landing-quiet landing-trial-note">
          Try an example change on a sample shop, no account needed, before you connect a computer. Your own tool still
          needs a connected computer.
        </p>
      </section>

      <section className="landing-section" aria-labelledby="it-problem-heading">
        <h2 id="it-problem-heading">The problem. Building the tool is the easy part now</h2>
        <p className="landing-section-lead">
          Coding agents have made it cheaper to build software, and more companies are building their own tools instead of
          buying them. Once the tool is live, the work does not stop. Internal tools keep needing small changes, because
          the process they support keeps changing.
        </p>
        <p className="landing-section-lead">
          Those requests tend to wait. Customer-facing work comes first, so a fix to an internal dashboard or admin screen
          often sits in a queue behind it. The change itself is usually small. The slow part is getting the request to the
          project: which screen, which words, which screenshot.
        </p>
      </section>

      <section className="landing-section" aria-labelledby="it-flow-heading">
        <h2 id="it-flow-heading">How Butterneck helps</h2>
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

      <section className="landing-section" aria-labelledby="it-fits-heading">
        <h2 id="it-fits-heading">Which changes fit</h2>
        <p className="landing-section-lead">Changes the person who asked can judge by looking at the screen:</p>
        <div className="landing-grid">
          {FITS.map((item) => (
            <article key={item.title} className="card landing-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section" aria-labelledby="it-dev-heading">
        <h2 id="it-dev-heading">What stays with a developer</h2>
        <ul className="landing-points">
          <li>
            Sign-in, permissions, billing, data models and anything security-related. They can look right on a preview and
            still be wrong.
          </li>
          <li>Changes to a shared component or style, since other screens use it.</li>
          <li>Migrations and anything that deletes data.</li>
          <li>
            Bugs whose cause isn&apos;t on a screen you can open in the preview, such as data from another system.
          </li>
          <li>The decision to ship.</li>
        </ul>
      </section>

      <section className="landing-section landing-safety" aria-labelledby="it-not-heading">
        <div>
          <p className="landing-kicker">Scope</p>
          <h2 id="it-not-heading">What this is not</h2>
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

      <section className="landing-section" aria-labelledby="it-faq-heading">
        <h2 id="it-faq-heading">Questions</h2>
        <div className="landing-faq">
          {INTERNAL_TOOLS_FAQS.map((item) => (
            <details key={item.q} className="card landing-card">
              <summary>{item.q}</summary>
              <ul className="landing-points">
                {item.lines.map((line) => (
                  <li key={line}>
                    {line.includes("see Pricing.") ? (
                      <>
                        {line.split("see Pricing.")[0]}see <Link href="/pricing">Pricing</Link>.
                      </>
                    ) : (
                      line
                    )}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>

      <section className="landing-section">
        <h2>Let the people who use the tool ask for the change.</h2>
        <div className="landing-cta">
          <a
            href={appUrl("/trial")}
            className="landing-btn primary"
            data-ga-event="trial_click"
            data-ga-location="internal_tools_page_footer"
          >
            Try an example change
          </a>
          <a href={appUrl("/signup")} className="landing-btn" data-ga-location="internal_tools_page_footer">
            Create workspace
          </a>
          <a
            href={WALKTHROUGH_URL}
            className="landing-btn landing-btn-text"
            target="_blank"
            rel="noopener noreferrer"
            data-ga-event="book_walkthrough_click"
            data-ga-location="internal_tools_page_footer"
          >
            Book a walkthrough
          </a>
        </div>
      </section>

      <section className="landing-section" aria-labelledby="it-more-heading">
        <h2 id="it-more-heading">Read more</h2>
        <p className="landing-quiet">
          <Link href="/ai-software-maintenance">AI software maintenance</Link> ·{" "}
          <Link href="/product-managers">For product managers</Link> ·{" "}
          <Link href="/blog/ai-change-requests-for-support-teams">AI change requests for support teams</Link> ·{" "}
          <Link href="/blog/reporter-checks-the-fix">Let the person who reported a bug check the fix</Link> ·{" "}
          <Link href="/integrations/jira">Jira integration</Link> · <Link href="/pricing">Pricing</Link> ·{" "}
          <Link href="/blog/saaspocalypse-internal-tools-maintenance">
            After the SaaSpocalypse: who maintains the tools companies build themselves?
          </Link>
        </p>
      </section>
    </main>
  );
}
