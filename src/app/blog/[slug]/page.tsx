import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PostBody } from "@/components/PostBody";
import { formatDate, formatUpdatedDate, getPost, POSTS, postPath, readingMinutes } from "@/content/blog";
import { brand, isAasaanWeb } from "@/lib/brand";
import { postFaqJsonLd } from "@/lib/schema";
import { appUrl, SITE_URL, siteUrl, WALKTHROUGH_URL, X_HANDLE } from "@/lib/site";
import { AasaanWebBlogPost, aasaanWebPostMeta } from "@/components/aasaanweb/AasaanWebBlog";
import { AASAANWEB_BLOG_PREVIEW, AASAANWEB_ROUTABLE_POSTS } from "@/content/aasaanweb-blog";
import { getAasaanWebPost } from "@/lib/aasaanweb-blog";
import { WorkshopKicker, WorkshopSeries } from "@/components/WorkshopSeries";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // AasaanWeb: published posts only (drafts too under `next dev` with AASAANWEB_BLOG_PREVIEW=1).
  if (isAasaanWeb) return AASAANWEB_ROUTABLE_POSTS.map((p) => ({ slug: p.slug }));
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  if (isAasaanWeb) {
    const awPost = getAasaanWebPost(slug);
    return awPost ? aasaanWebPostMeta(awPost, AASAANWEB_BLOG_PREVIEW) : {};
  }
  const post = getPost(slug);
  if (!post) return {};
  const path = siteUrl(postPath(post.slug));
  return {
    title: post.seoTitle ?? post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: post.seoTitle ?? post.title,
      description: post.description,
      url: path,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: post.cover.src, width: post.cover.width, height: post.cover.height, alt: post.cover.alt }],
    },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      creator: X_HANDLE,
      title: post.seoTitle ?? post.title,
      description: post.description,
      images: [post.cover.src],
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  if (isAasaanWeb) {
    const awPost = getAasaanWebPost(slug);
    if (!awPost) notFound();
    return <AasaanWebBlogPost post={awPost} preview={AASAANWEB_BLOG_PREVIEW} />;
  }
  const post = getPost(slug);
  if (!post) notFound();
  const url = siteUrl(postPath(post.slug));
  const others = POSTS.filter((p) => p.slug !== post.slug);
  const faq = postFaqJsonLd(post.body, url);

  return (
    <main id="content" className="blog-page blog-post">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${url}#article`,
              headline: post.title,
              description: post.description,
              image: siteUrl(post.cover.src),
              datePublished: post.date,
              dateModified: post.updated ?? post.date,
              author: { "@type": "Organization", name: post.author, url: SITE_URL },
              publisher: { "@id": `${SITE_URL}/#organization` },
              mainEntityOfPage: url,
              keywords: post.tags.join(", "),
              inLanguage: "en",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Blog", item: siteUrl("/blog") },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
              ],
            },
            ...(faq ? [faq] : []),
          ],
        }}
      />
      <nav aria-label="Breadcrumb" className="muted blog-crumbs">
        <Link href="/">Home</Link> / <Link href="/blog">Blog</Link>
      </nav>
      <article>
        <header>
          <WorkshopKicker slug={post.slug} />
          <h1>{post.title}</h1>
          <p className="muted blog-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && post.updated !== post.date ? (
              <>
                {" · "}
                <time dateTime={post.updated}>{`Updated ${formatUpdatedDate(post.updated)}`}</time>
              </>
            ) : null}{" "}
            · {post.author} ·{" "}
            {readingMinutes(post)} min read
          </p>
          <img
            className="blog-cover"
            src={post.cover.src}
            alt={post.cover.alt}
            width={post.cover.width}
            height={post.cover.height}
            fetchPriority="high"
          />
        </header>
        <PostBody body={post.body} />
      </article>
      <WorkshopSeries slug={post.slug} />
      <aside className="blog-cta">
        <h2>Try {brand.name} on your own project</h2>
        <p className="muted">
          Starter is free for one developer and one person who asks for changes.{" "}
          {!isAasaanWeb && <>A workspace owner can also try Pro for one month.{" "}</>}
          <Link href="/pricing">See pricing</Link>.
        </p>
        <a href={appUrl("/signup")} className="landing-btn primary" data-ga-location="blog_post_cta">
          Create a free workspace
        </a>
        {!isAasaanWeb && (
          <p className="landing-quiet landing-trial-note">
            <a href={appUrl("/trial")} data-ga-event="trial_click" data-ga-location="blog_post_cta">
              Try an example change on a sample shop, no account needed
            </a>{" "}
            before you connect a computer. Your own project still needs a connected computer; Starter is free.
          </p>
        )}
        {/* Demo line, unless the post body already links the same booking page (no duplicate demo link). */}
        {!isAasaanWeb && WALKTHROUGH_URL && !post.body.includes(WALKTHROUGH_URL) && (
          <p className="landing-quiet landing-trial-note">
            Prefer a guided look?{" "}
            <a
              href={WALKTHROUGH_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ga-event="book_walkthrough_click"
              data-ga-location="blog_post_cta"
            >
              Book a 30-minute demo
            </a>
            .
          </p>
        )}
      </aside>
      {others.length > 0 && (
        <section className="blog-more" aria-labelledby="more-heading">
          <h2 id="more-heading">More from the blog</h2>
          <ul>
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={postPath(p.slug)}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
