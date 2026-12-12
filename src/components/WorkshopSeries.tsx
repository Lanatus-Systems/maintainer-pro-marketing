import Link from "next/link";
import { postPath } from "@/content/blog";
import { WORKSHOP, workshopAround } from "@/content/workshop";

export function WorkshopKicker({ slug }: { slug: string }) {
  const here = workshopAround(slug);
  if (!here) return null;
  return (
    <p className="muted workshop-kicker">
      The workshop · Story {here.current.n}
    </p>
  );
}

/** Published stories link. The rest stay visible so the chain has a place to grow. */
export function WorkshopSeries({ slug }: { slug: string }) {
  const here = workshopAround(slug);
  if (!here) return null;
  return (
    <nav className="workshop" aria-label="The workshop">
      <h2>The workshop</h2>
      <p className="muted">
        One story for each delay. Bubo keeps the same order in every one: the person who asked looks, then a developer decides.
      </p>
      <ol>
        {WORKSHOP.map((story) => {
          const current = story.n === here.current.n;
          return (
            <li key={story.n} className={current ? "is-current" : undefined}>
              <span className="workshop-n">{story.n}</span>
              <span>
                {story.slug && !current ? (
                  <Link href={postPath(story.slug)}>{story.title}</Link>
                ) : (
                  <strong>{story.title}</strong>
                )}
                <span className="muted workshop-problem">{story.problem}</span>
              </span>
              {!story.slug ? <span className="workshop-soon">Coming</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
