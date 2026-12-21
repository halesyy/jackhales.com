type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Structured data for search engines and AI assistants. `<` is escaped so content can't close the tag. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
