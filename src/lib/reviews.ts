/**
 * Public parent reviews from the Home Tuitions Bangalore Google profile, the
 * tuition business Chalkboard absorbed (teaching since 2018). Shared by the
 * /tuitions proof section and the homepage Tuitions card.
 *
 * Quotes are verbatim and attributed by name so a parent can click through
 * and find the same words. Never reword them. No AggregateRating markup: the
 * reviews belong to the Home Tuitions Bangalore profile, not this site.
 */
export const REVIEWS_URL = "https://maps.app.goo.gl/hRzdE5WesLdoGDpg6";

/** Live figures from the Home Tuitions Bangalore Google profile. */
export const RATING = { value: 4.9, count: 43 };

export interface ReviewQuote {
  text: string;
  name: string;
}

/* Verbatim from Google. Trimmed only where Google itself truncates. */
export const REVIEW_QUOTES: ReviewQuote[] = [
  {
    text: "Great place to send your kids to get the best education coaching. Emphasising conceptual clarity over rote learning for in-depth knowledge.",
    name: "Manikandan Kj",
  },
  {
    text: "The personalised attention and tailored learning plan have greatly contributed to academic progress. Their expertise, teaching style, and commitment to student success make them an excellent choice.",
    name: "Sarikonda Karthik Raju",
  },
  {
    text: "Tutors' knowledge and way of making things easier for learners is praise worthy.",
    name: "Imran Hassan",
  },
];
