import { BUSINESS_CONFIG } from '@/config/business';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

/**
 * Route-level SEO component using React 19 native document metadata hoisting.
 */
export function SEO({
  title,
  description,
  canonicalPath = '/',
  noIndex = false,
  structuredData,
}: SEOProps) {
  const normalizedBase = BUSINESS_CONFIG.siteUrl.replace(/\/+$/, '');
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${normalizedBase}${normalizedPath}`;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noIndex ? <meta name="robots" content="noindex, nofollow" /> : null}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BUSINESS_CONFIG.brandName} />
      {structuredData ? (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      ) : null}
    </>
  );
}
