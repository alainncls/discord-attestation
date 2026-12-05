import { APP_NAME, APP_URL, CONTENT_UPDATED, FAQ, SOCIAL_IMAGE } from './landingContent';

const website = 'https://alainnicolas.fr/';
const person = { '@id': `${website}fr/#person` };
const app = { '@id': `${APP_URL}#app` };
const breadcrumb = { '@id': `${APP_URL}#breadcrumb` };

export const renderStructuredData = () =>
  `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...app,
        '@type': 'WebApplication',
        name: APP_NAME,
        url: APP_URL,
        description:
          'Create blockchain attestations of your Discord server memberships on Linea. Verify and showcase your community participation with Verax Protocol.',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Any',
        author: person,
        creator: person,
        image: SOCIAL_IMAGE,
        screenshot: SOCIAL_IMAGE,
        inLanguage: 'en',
        isAccessibleForFree: true,
        browserRequirements: 'Requires JavaScript and an EVM wallet',
        featureList: [
          'Issue a Verax attestation per Discord server',
          'Verify membership on-chain without sharing your Discord username',
          'Supports Linea Mainnet and Linea Sepolia',
        ],
        sameAs: ['https://github.com/alainncls/discord-attestation'],
        subjectOf: { '@id': `${website}en/projects/discord-attestation/#project` },
        about: [
          { '@type': 'Thing', name: 'Discord', sameAs: 'https://discord.com/' },
          { '@type': 'Thing', name: 'Verax', sameAs: 'https://www.ver.ax/' },
          { '@type': 'Thing', name: 'Linea', sameAs: 'https://linea.build/' },
        ],
        dateModified: CONTENT_UPDATED,
      },
      {
        '@type': 'WebPage',
        '@id': `${APP_URL}#webpage`,
        url: APP_URL,
        name: APP_NAME,
        mainEntity: app,
        isPartOf: { '@id': `${website}#website` },
        breadcrumb,
      },
      {
        ...breadcrumb,
        '@type': 'BreadcrumbList',
        itemListElement: [
          ['Alain Nicolas', `${website}en/`],
          ['Projects', `${website}en/projects/`],
          [APP_NAME, APP_URL],
        ].map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${APP_URL}#faq-title`,
        mainEntity: FAQ.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }).replaceAll('<', '\\u003c')}</script>`;

export const renderSitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${APP_URL}</loc>
    <lastmod>${CONTENT_UPDATED}</lastmod>
  </url>
</urlset>
`;
