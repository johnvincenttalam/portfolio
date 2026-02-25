import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description }) {
  const siteTitle = 'DevStudio';
  const fullTitle = title ? `${title} | ${siteTitle}` : `${siteTitle} | Custom UI/UX & Business Web Systems`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
