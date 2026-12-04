import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { formatDate, POSTS, postPath, readingMinutes } from "@/content/blog";
import { brand, isAasaanWeb } from "@/lib/brand";
import { breadcrumbJsonLd } from "@/lib/schema";
import { DEFINITION } from "@/content/landing";
import { pageMeta } from "@/lib/meta";
import { appUrl, siteUrl, WALKTHROUGH_URL } from "@/lib/site";
import { AasaanWebBlogIndex, aasaanWebBlogIndexMeta } from "@/components/aasaanweb/AasaanWebBlog";

const title = "Blog";
const description = `Notes from the ${brand.name} team on AI coding with a human in the loop, live previews, and getting change requests from the product team to the project.`;

export const metadata: Metadata = isAasaanWeb ? aasaanWebBlogIndexMeta : pageMeta({
  title,
  description,
  path: "/blog",
  // Neutral site card: the newest post's cover would make every share of the index look like that post.
  image: "/og.png",
  imageAlt: `${brand.name} blog`,
});

export default function BlogIndex() {
  // The AasaanWeb site has its own blog (src/content/aasaanweb-blog.ts).
  if (isAasaanWeb) return <AasaanWebBlogIndex />;
  return (
    <main id="content" className="blog-page">
      <JsonLd data={breadcrumbJsonLd(title, "/blog")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${brand.name} blog`,
          url: siteUrl("/blog"),
          // datePublished: first ship of /blog in 3b1ca9a79677a8ab92f1b9430fc8cc6e618d4cb5 (2026-10-27).
          datePublished: "2026-10-27",
          // dateModified: newest post.updated ?? post.date in this index (same rule as article pages).
          dateModified: POSTS.map((p) => p.updated ?? p.date).sort().at(-1),
          blogPost: POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: siteUrl(postPath(p.slug)),
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
          })),
        }}
      />
      <p className="legal-kicker">Blog</p>
      <h1>Notes from the {brand.name} team</h1>
      <p className="landing-section-lead">
        How product teams hand change requests to AI, and why a developer still decides what goes
        live. <a href="/blog/rss.xml">RSS feed</a>.
      </p>
      <p className="landing-quiet landing-definition">{DEFINITION}</p>
      <ul className="blog-list">
        {POSTS.map((post) => (
          <li key={post.slug} className="blog-card">
            <Link href={postPath(post.slug)} className="blog-card-link">
              <img
                src={post.cover.src}
                alt={post.cover.alt}
                width={post.cover.width}
                height={post.cover.height}
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="muted blog-meta">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post)} min read
                </p>
                <h2>{post.title}</h2>
                <p className="muted">{post.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {/* Same CTA pair as /integrations/jira, plus the sample-shop note used in the blog-post CTA. */}
      <aside className="blog-cta">
        <h2>Try {brand.name} on your own project</h2>
        <div className="landing-cta">
          <a href={appUrl("/signup")} className="landing-btn primary" data-ga-location="blog_index">
            Create a free workspace
          </a>
          {WALKTHROUGH_URL && (
            <a
              href={WALKTHROUGH_URL}
              className="landing-btn"
              target="_blank"
              rel="noopener noreferrer"
              data-ga-event="book_walkthrough_click"
              data-ga-location="blog_index"
            >
              Book a walkthrough
            </a>
          )}
        </div>
        <p className="landing-quiet landing-trial-note">
          <a href={appUrl("/trial")} data-ga-event="trial_click" data-ga-location="blog_index">
            Try an example change on a sample shop, no account needed
          </a>{" "}
          before you connect a computer. Your own project still needs a connected computer; Starter is free.
        </p>
      </aside>
    </main>
  );
}
