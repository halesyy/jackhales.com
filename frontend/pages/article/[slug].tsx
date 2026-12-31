import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import { useEffect, useState } from "react";

import { ArticleView } from "../../components/ArticleView";
import { JsonLd } from "../../components/JsonLd";
import { MathsPuzzleLink } from "../../components/MathsPuzzleLink";
import { ReadNext } from "../../components/ReadNext";
import { SiteShell } from "../../components/SiteShell";
import { fetchArticle, fetchArticles, recordArticleView } from "../../lib/api";
import { graph, PERSON_ID, SITE_URL, WEBSITE_ID } from "../../lib/seo";
import { pickReadNext, type readNextArticle } from "../../lib/readNext";
import type { articleDetail } from "../../lib/types";

type articlePageProps = { article: articleDetail; readNext: readNextArticle | null };

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const articles = await fetchArticles();
    return {
      paths: articles.map((article) => ({ params: { slug: article.slug } })),
      fallback: "blocking",
    };
  } catch (error) {
    console.warn("Article API was unavailable during the build; articles will be generated on first request.", error);
    return { paths: [], fallback: "blocking" };
  }
};

export const getStaticProps: GetStaticProps<articlePageProps, { slug: string }> = async ({ params }) => {
  if (!params?.slug) return { notFound: true, revalidate: 60 };

  try {
    const article = await fetchArticle(params.slug);
    // A missing suggestion must never take the article down with it.
    const readNext = await fetchArticles()
      .then((articles) => pickReadNext(articles, article.slug))
      .catch(() => null);
    return {
      props: { article, readNext },
      revalidate: 300,
    };
  } catch {
    return { notFound: true, revalidate: 60 };
  }
};

export default function ArticlePage({ article, readNext }: articlePageProps) {
  const [views, setViews] = useState<number | null>(null);
  const seo = article.seo;
  const metaTitle = seo?.metaTitle || `${article.title} — Jack Hales`;
  const metaDescription = seo?.metaDescription || article.summary;
  const socialImage = seo?.ogImageUrl || article.heroImage?.url || null;
  const pageUrl = `${SITE_URL}/article/${encodeURIComponent(article.slug)}`;
  // An article first published elsewhere (e.g. on geelongsoftware.com) keeps its own canonical link.
  const canonicalUrl = seo?.canonicalUrl || pageUrl;
  const articleJsonLd = graph({
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: article.title,
    description: metaDescription,
    datePublished: article.publishedAt,
    url: pageUrl,
    mainEntityOfPage: { "@id": canonicalUrl },
    ...(socialImage ? { image: socialImage } : {}),
    author: { "@type": "Person", "@id": PERSON_ID, name: "Jack Hales", url: SITE_URL },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en-AU",
    isAccessibleForFree: true,
  });

  useEffect(() => {
    let active = true;

    recordArticleView(article.slug)
      .then((result) => {
        if (active) setViews(result.views);
      })
      .catch(() => {
        // Reading the article should still work if analytics is unavailable.
      });

    return () => {
      active = false;
    };
  }, [article.slug]);

  return (
    <SiteShell>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        {seo?.keywords?.length ? <meta name="keywords" content={seo.keywords.join(", ")} /> : null}
        <link rel="canonical" href={canonicalUrl} />
        {seo?.noIndex ? <meta name="robots" content="noindex, nofollow" /> : null}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={seo?.metaTitle || article.title} />
        <meta property="og:description" content={metaDescription} />
        {socialImage ? <meta property="og:image" content={socialImage} /> : null}
        <meta name="twitter:card" content={socialImage ? "summary_large_image" : "summary"} />
        <meta property="article:published_time" content={article.publishedAt} />
      </Head>
      {seo?.noIndex ? null : <JsonLd data={articleJsonLd} />}

      <ArticleView article={article} views={views} />
      {readNext ? <ReadNext article={readNext} /> : null}
      <MathsPuzzleLink slug={article.slug} />
    </SiteShell>
  );
}
