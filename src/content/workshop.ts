/**
 * The workshop: one Bubo story per delay a product team already knows.
 * To publish the next story, add the post, register it in blog.ts, and set `slug` here.
 * The story page links published entries and shows the rest as coming.
 */
export type WorkshopStory = {
  n: number;
  title: string;
  /** The delay this story is about, in one sentence. */
  problem: string;
  slug?: string;
};

export const WORKSHOP: WorkshopStory[] = [
  {
    n: 1,
    slug: "bubo-and-the-change-that-wanted-to-fly",
    title: "Bubo and the change that wanted to fly",
    problem: "A small change wants to go live before the person who asked has looked at the running screen.",
  },
  {
    n: 2,
    slug: "the-week-between-the-sentence-and-the-project",
    title: "The week between the sentence and the project",
    problem: "Which page, which screenshot, and which comment is the real request.",
  },
  {
    n: 3,
    title: "The ticket that stayed on the board",
    problem: "A Jira ticket still has to be carried over to the project.",
  },
  {
    n: 4,
    title: "The person who already knew",
    problem: "The person who reported a bug sees the fix after it has shipped.",
  },
  {
    n: 5,
    title: "The words customers keep asking about",
    problem: "A confusing label comes back as another ticket.",
  },
  {
    n: 6,
    title: "The hand on the window",
    problem: "A developer still decides what goes live.",
  },
];

export function workshopAround(slug: string) {
  const index = WORKSHOP.findIndex((story) => story.slug === slug);
  if (index < 0) return null;
  return {
    current: WORKSHOP[index],
    previous: WORKSHOP[index - 1],
    next: WORKSHOP[index + 1],
  };
}
