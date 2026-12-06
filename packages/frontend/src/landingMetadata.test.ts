import { describe, expect, it } from 'vitest';
import { render } from './entry-server';
import { APP_URL, CONTENT_UPDATED } from './landingContent';
import { renderSitemap, renderStructuredData } from './landingMetadata';

interface GraphNode {
  '@id': string;
}
interface FaqNode extends GraphNode {
  mainEntity: { name: string; acceptedAnswer: { text: string } }[];
}

describe('landing metadata', () => {
  it('links the application graph and keeps structured FAQs identical to the visible HTML', () => {
    const html = `${renderStructuredData()}${render()}`;
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    expect(blocks).toHaveLength(1);
    const payload = blocks[0]?.[1];
    if (!payload) throw new Error('Missing structured data');
    const graph = JSON.parse(payload) as { '@graph': [GraphNode, GraphNode, GraphNode, FaqNode] };
    const [app, page, crumbs, faq] = graph['@graph'];
    expect(app).toMatchObject({
      '@type': 'WebApplication',
      '@id': `${APP_URL}#app`,
      author: { '@id': 'https://alainnicolas.fr/fr/#person' },
      creator: { '@id': 'https://alainnicolas.fr/fr/#person' },
      subjectOf: { '@id': 'https://alainnicolas.fr/en/projects/discord-attestation/#project' },
      dateModified: CONTENT_UPDATED,
    });
    expect(page).toMatchObject({
      '@id': `${APP_URL}#webpage`,
      mainEntity: { '@id': app['@id'] },
      breadcrumb: { '@id': crumbs['@id'] },
      isPartOf: { '@id': 'https://alainnicolas.fr/#website' },
    });
    expect(crumbs['@id']).toBe(`${APP_URL}#breadcrumb`);
    expect(faq['@id']).toBe(`${APP_URL}#faq-title`);
    const visible = new DOMParser().parseFromString(html, 'text/html');
    const entries = [...visible.querySelectorAll('.faq-entry')];
    expect(faq.mainEntity).toHaveLength(entries.length);
    for (const [index, entry] of entries.entries()) {
      const structuredEntry = faq.mainEntity[index];
      if (!structuredEntry) throw new Error(`Missing FAQ entry ${String(index)}`);
      expect(entry.querySelector('h3')?.textContent).toBe(structuredEntry.name);
      expect(entry.querySelector('p')?.textContent).toBe(structuredEntry.acceptedAnswer.text);
    }
    expect(visible.querySelector('time')?.dateTime).toBe(CONTENT_UPDATED);
  });

  it('uses the content revision for the canonical sitemap URL', () => {
    const sitemap = new DOMParser().parseFromString(renderSitemap(), 'application/xml');
    expect(sitemap.querySelector('parsererror')).toBeNull();
    expect(sitemap.querySelector('loc')?.textContent).toBe(APP_URL);
    expect(sitemap.querySelectorAll('lastmod')).toHaveLength(1);
    expect(sitemap.querySelector('lastmod')?.textContent).toBe(CONTENT_UPDATED);
  });
});
