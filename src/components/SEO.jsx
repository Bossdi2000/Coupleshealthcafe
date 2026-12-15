import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/siteConfig';

export default function SEO({
  title,
  description,
  path = '/',
  type = 'website',
  schema = null,
}) {
  const fullTitle = title
    ? `${title} | ${siteConfig.brand.name}`
    : `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`;
  const metaDescription =
    description ||
    'Couples Health Cafe is a book-writing and educational brand focused on thoughtful reading, connection, and personal growth for couples and women.';
  const canonicalUrl = `${siteConfig.brand.siteUrl}${path}`;
  const ogImage = `${siteConfig.brand.siteUrl}/logo.jpg`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:site_name" content={siteConfig.brand.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />

      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}
