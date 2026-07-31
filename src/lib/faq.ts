/**
 * FAQ content, shared between the visible accordion and the JSON-LD.
 *
 * Google only honours FAQPage markup when the answer in the structured data is
 * the answer a visitor can actually read. The usual way that breaks is someone
 * editing the copy months later and leaving the schema behind it untouched, so
 * both are derived from one array and cannot drift.
 *
 * Answers are plain strings deliberately: no markup means nothing that can
 * differ between the serialised `text` field and the rendered DOM.
 */

export interface FaqItem {
  /** The question, verbatim in both the summary and `Question.name`. */
  q: string;
  /** The answer, verbatim in both the panel and `Answer.text`. */
  a: string;
}

export function faqPageSchema(items: readonly FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
