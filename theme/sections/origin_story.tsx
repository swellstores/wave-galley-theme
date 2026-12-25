import { useId } from 'react';
import type { ImageData } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, Image, sectionColours, safeUrl } from 'ui-kit';

// Where it comes from: the merchant's story of a farm, a producer, a mill or the bakery itself. A photo (or the theme's
// pattern in the store's colors), the story, a quote with who said it, a few facts (Region, Altitude, Since…) and a
// link to the products. All the merchant's own words; product facts belong on the product (attributes), where the
// product page's details show them. Nothing without a heading or text.
export const schema = {
  label: 'Origin and producer story',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'About us' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Our story' },
    { id: 'text', type: 'textarea', label: 'Story', default: 'Learn more about who we are and where our food comes from.' },
    { id: 'image', type: 'image', label: 'Photo' },
    { id: 'quote', type: 'textarea', label: 'Quote' },
    { id: 'quote_by', type: 'text', label: 'Who said it' },
    {
      id: 'facts', type: 'list', label: 'Facts', max: 6,
      item: [
        { id: 'label', type: 'text', label: 'Label' },
        { id: 'value', type: 'text', label: 'Value' },
      ],
      default: [],
    },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'layout', type: 'select', label: 'Photo side', options: ['left', 'right'], default: 'left' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'oat', 'paper', 'terracotta'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .os { padding: var(--uk-section-md) 0; }
& .os.is-oat { background: var(--uk-color-muted-bg); }
& .os.is-paper { background: var(--uk-color-surface); }
& .os.is-terracotta { background: var(--uk-color-accent-strong); }
& .os.is-terracotta .os-copy { --uk-color-heading: var(--uk-color-bg); --uk-color-ink: var(--uk-color-bg); --uk-color-text-muted: color-mix(in srgb, var(--uk-color-bg) 86%, transparent); --uk-color-accent-text: var(--uk-color-bg); --uk-color-line-strong: color-mix(in srgb, var(--uk-color-bg) 34%, transparent); color: var(--uk-color-bg); }
& .os.is-terracotta :focus-visible { outline-color: var(--uk-color-bg); }
& .os-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--uk-space-8); align-items: center; }
& .os-grid.is-right .os-visual { order: 2; }
& .os-photo { aspect-ratio: 5 / 6; border-radius: var(--uk-radius-lg); }
& .os-art { position: relative; display: grid; place-items: center; aspect-ratio: 5 / 6; overflow: hidden; border-radius: var(--uk-radius-lg); background: var(--uk-color-highlight); color: var(--uk-color-bg); }
& .os-art .art { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .14; }
& .os-art .os-icon { position: relative; display: grid; place-items: center; width: 38%; aspect-ratio: 1; border-radius: 50%; background: color-mix(in srgb, var(--uk-color-bg) 14%, transparent); box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--uk-color-bg) 40%, transparent); }
& .os-text { max-width: 36em; margin: 0; font-size: var(--uk-text-lg); line-height: 1.6; color: var(--uk-color-text-muted); white-space: pre-line; }
& .os-quote { margin: var(--uk-space-6) 0 0; padding: 0; padding-inline-start: var(--uk-space-5); border-inline-start: 3px solid var(--uk-color-accent); }
& .os.is-terracotta .os-quote { border-inline-start-color: var(--uk-color-bg); }
& .os-quote p { margin: 0; font-family: var(--uk-font-heading); font-size: var(--uk-heading-sm); font-weight: 500; line-height: 1.35; color: var(--uk-color-heading); }
& .os-quote footer { margin-top: var(--uk-space-2); font-size: var(--uk-text-sm); font-weight: 700; color: var(--uk-color-text-muted); }
& .os-facts { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr)); gap: 0 var(--uk-space-5); margin: var(--uk-space-6) 0 0; }
& .os-facts div { min-width: 0; overflow-wrap: anywhere; padding: var(--uk-space-3) 0; border-top: 1px solid var(--uk-color-line-strong); }
& .os-facts dt { font-size: var(--uk-text-xs); font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--uk-color-text-muted); }
& .os-facts dd { margin: 4px 0 0; font-family: var(--uk-font-heading); font-size: 19px; font-weight: 600; color: var(--uk-color-heading); }
& .os-link { display: inline-block; margin-top: var(--uk-space-6); }
@media (max-width: 900px) {
  & .os-grid { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-6); }
  & .os-grid.is-right .os-visual { order: 0; }
  & .os-photo, & .os-art { aspect-ratio: 4 / 3; }
}
`;

type Props = {
  eyebrow?: string; heading?: string; text?: string; image?: ImageData | null; quote?: string; quote_by?: string; facts?: { label?: string; value?: string }[];
  link_label?: string; link_href?: string; layout?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

// a dark color of the merchant's own can't be read on a dark band: with one the section stands on the page's color, as before
const dim = (c?: string) => !!c && [1, 3, 5].reduce((n, i) => n + parseInt(c.slice(i, i + 2), 16) * (i === 1 ? 0.299 : i === 3 ? 0.587 : 0.114), 0) < 150;

export default function OriginStory(p: Props) {
  const pid = `os${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  if (!p.heading && !p.text) return null;
  const facts = (Array.isArray(p.facts) ? p.facts : []).filter((f) => f && f.label && f.value);
  const link = { href: safeUrl(p.link_href) };
  const colours = sectionColours(p);
  const tone = colours?.background || dim(colours?.color) || dim(colours?.['--uk-color-accent']) ? 'page' : p.tone === 'oat' || p.tone === 'paper' || p.tone === 'terracotta' ? p.tone : 'page';
  // on terracotta the merchant's text and accent colors are the words' own: the band keeps its color
  const words = tone === 'terracotta' ? colours : undefined;
  return (
    <section className={`os is-${tone}`} style={{ ...sectionColours(words ? {} : p) }}>
      <Container>
        <div className={p.layout === 'right' ? 'os-grid is-right' : 'os-grid'}>
          <div className="os-visual">
            {p.image ? (
              <div className="uk-media os-photo"><Image image={p.image} sizes="(max-width: 900px) 100vw, 560px" /></div>
            ) : (
              <div className="os-art" aria-hidden="true">
                <svg className="art" focusable="false">
                  <defs>
                    <pattern id={pid} width="96" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
                      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M14 70c0-16 10-26 30-26 0 20-12 28-29 28M14 70l16-16" />
                        <path d="M60 30c8-8 18-8 26 0-8 8-18 8-26 0z" />
                      </g>
                      <circle cx="70" cy="70" r="2" fill="currentColor" />
                      <circle cx="30" cy="20" r="1.5" fill="currentColor" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#${pid})`} />
                </svg>
                <span className="os-icon"><Icon name="leaf" size={56} /></span>
              </div>
            )}
          </div>
          <div className="os-copy" style={{ '--uk-color-bg': words?.color, '--uk-color-accent-text': words?.['--uk-color-accent'] }}>
            {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
            {p.heading ? <Heading>{p.heading}</Heading> : null}
            {p.text ? <p className="os-text">{p.text}</p> : null}
            {p.quote ? (
              <blockquote className="os-quote">
                <p>{`“${p.quote}”`}</p>
                {p.quote_by ? <footer>{p.quote_by}</footer> : null}
              </blockquote>
            ) : null}
            {facts.length ? (
              <dl className="os-facts">
                {facts.map((f, i) => <div key={i}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
            ) : null}
            {p.link_label && link.href ? <a className="uk-link os-link" href={link.href}>{p.link_label}</a> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
