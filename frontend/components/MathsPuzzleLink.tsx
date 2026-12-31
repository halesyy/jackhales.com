import { ArrowRight } from "lucide-react";

const MATHS_PUZZLE_URL = "https://math.jackhales.com";

/** The prime-number articles: their readers are the ones likely to enjoy a maths puzzle. */
const PRIME_ARTICLE_SLUGS = new Set([
  "where-prime-prediction-actually-stands-in-2026",
  "working-out-the-constant-left-open-in-gafni-and-taos-prime-gap-paper",
  "prime-number-research-2024",
  "prime-number-research-2022",
]);

/** One small line at the very end of a prime-number article; nothing on any other article. */
export function MathsPuzzleLink({ slug }: { slug: string }) {
  if (!PRIME_ARTICLE_SLUGS.has(slug)) return null;
  return (
    <p className="maths-puzzle">
      Like numbers?{" "}
      <a href={MATHS_PUZZLE_URL} target="_blank" rel="noopener">
        Try a 10-second maths puzzle. <ArrowRight size={14} aria-hidden="true" />
      </a>
    </p>
  );
}
