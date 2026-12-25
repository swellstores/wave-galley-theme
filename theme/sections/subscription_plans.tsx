import { useId } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { CardRating, Container, Eyebrow, Heading, Icon, Image, ProductForm, sectionColours } from 'ui-kit';

// Subscribe and save: how it works (the merchant's steps and perks) beside a product's own subscription plans, bought
// in place with ui-kit's ProductForm, Subscribe chosen first, every plan with its frequency, price and saving from
// Swell. The product is the one picked here when it sells by subscription, else the first product of the list that
// does (by default the store's featured products), so a new store shows a real plan at once. Without such a product the
// band keeps its words and link, and shows nothing when it has no link either: no plan is ever invented.
const ICONS = ['box', 'clock', 'check', 'truck', 'sparkle', 'gift', 'heart', 'leaf'] as const;
export const schema = {
  label: 'Subscribe and save',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Subscribe and save' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Never run out' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Choose what you love and how often it comes. Cancel from your account.' },
    { id: 'product', type: 'product', label: 'Product', help: 'Sold by subscription.', default: 'first' },
    { id: 'products', type: 'product_list', label: 'Else the first of these sold by subscription', max: 24, default: { from: 'all', sort: 'featured', limit: 24 } },
    {
      id: 'steps', type: 'list', label: 'How it works', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['box', 'clock', 'check', 'truck', 'sparkle', 'gift', 'heart', 'leaf'], default: 'check' },
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [
        { icon: 'box', title: 'Pick your favorite', text: 'Choose from everything we make by subscription.' },
        { icon: 'clock', title: 'Set how often', text: 'Every plan shows how often it arrives and what it costs.' },
        { icon: 'check', title: 'Stay in control', text: 'Cancel from your account.' },
      ],
    },
    {
      id: 'perks', type: 'list', label: 'Perks', help: 'These are your own promises.', max: 4,
      item: [{ id: 'text', type: 'text', label: 'Perk' }],
      default: [],
    },
    { id: 'purchase_default', type: 'select', label: 'Chosen first', options: ['subscribe', 'one_time'], default: 'subscribe' },
    { id: 'layout', type: 'select', label: 'Product side', options: ['right', 'left'], default: 'right' },
    { id: 'tone', type: 'select', label: 'Background', options: ['green', 'terracotta', 'oat', 'page'], default: 'green' },
    { id: 'pattern', type: 'select', label: 'Pattern', options: ['show', 'hide'], default: 'show' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'anchor', type: 'text', label: 'Anchor name', help: 'Links to #name land here.', default: 'subscribe' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .sub { position: relative; overflow: hidden; padding: var(--uk-section-md) 0; }
& .sub.is-green { background: var(--uk-color-highlight); }
& .sub.is-terracotta { background: var(--uk-color-accent-strong); }
& .sub.is-oat { background: var(--uk-color-muted-bg); }
& .sub.is-dark .sub-copy { --uk-color-heading: var(--uk-color-bg); --uk-color-ink: var(--uk-color-bg); --uk-color-text-muted: color-mix(in srgb, var(--uk-color-bg) 86%, transparent); --uk-color-accent-text: var(--uk-color-bg); --uk-color-line: color-mix(in srgb, var(--uk-color-bg) 26%, transparent); color: var(--uk-color-bg); }
& .sub.is-dark .sub-copy :focus-visible { outline-color: var(--uk-color-bg); }
& .art { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; color: var(--uk-color-bg); opacity: .1; }
& .sub.is-oat .art, & .sub.is-page .art { color: var(--uk-color-accent); opacity: .08; }
& .sub-grid { position: relative; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: var(--uk-space-8); align-items: center; }
& .sub-grid.is-left { grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); }
& .sub-grid.is-left .sub-copy { order: 2; }
& .sub-text { max-width: 34em; margin: 0; font-size: var(--uk-text-lg); line-height: 1.55; color: var(--uk-color-text-muted); }
& .sub-steps { display: grid; gap: var(--uk-space-4); margin: var(--uk-space-6) 0 0; padding: 0; list-style: none; counter-reset: step; }
& .sub-step { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 2px var(--uk-space-4); align-items: start; }
& .sub-icon { grid-row: span 2; display: grid; place-items: center; width: 48px; height: 48px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-ink) 10%, transparent); color: var(--uk-color-ink); }
& .sub-step strong { font-size: var(--uk-text-md); color: var(--uk-color-heading); }
& .sub-step span { font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .sub-perks { display: flex; flex-wrap: wrap; gap: 8px 20px; margin: var(--uk-space-5) 0 0; padding: var(--uk-space-4) 0 0; list-style: none; border-top: 1px solid var(--uk-color-line); font-size: var(--uk-text-sm); font-weight: 700; color: var(--uk-color-ink); }
& .sub-perks li { display: inline-flex; align-items: center; gap: 6px; }
& .sub-link { display: inline-block; margin-top: var(--uk-space-5); }
& .sub-card { display: grid; gap: var(--uk-space-4); padding: var(--uk-space-5); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); color: var(--uk-color-ink); box-shadow: 0 1px 2px color-mix(in srgb, var(--uk-color-ink) 8%, transparent), 0 24px 48px color-mix(in srgb, var(--uk-color-ink) 14%, transparent); }
& .sub-top { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: var(--uk-space-4); align-items: center; }
& .sub-photo { width: 96px; height: 96px; }
& .sub-name { margin: 0; font-family: var(--uk-font-heading); font-size: var(--uk-heading-sm); font-weight: 600; line-height: 1.2; }
& .sub-name a { color: var(--uk-color-heading); text-decoration: none; }
& .sub-name a:hover { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .uk-card-rating { font-weight: 600; line-height: inherit; }
& .sub-save { display: inline-flex; margin-top: 6px; padding: 5px 10px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-highlight) 14%, var(--uk-color-surface)); color: var(--uk-color-highlight); font-size: 12.5px; font-weight: 800; }
& .sub-card .uk-plans { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); padding-inline-start: 0; gap: 8px; }
& .sub-card .uk-plans > .uk-check { align-items: flex-start; padding: 10px 12px; border-radius: var(--uk-radius-sm); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); background: var(--uk-color-bg); }
& .sub-card .uk-plans > .uk-check:has(input:checked) { box-shadow: inset 0 0 0 2px var(--uk-color-accent); background: var(--uk-color-accent-soft); }
& .sub-card .uk-plans > .uk-check > input { margin-top: 2px; }
& .sub-card .uk-plans .uk-option-price { display: block; margin-top: 2px; }
@media (prefers-reduced-motion: no-preference) {
  & .sub-card .uk-plans > .uk-check { transition: box-shadow .2s ease, background-color .2s ease; }
}
@media (max-width: 900px) {
  & .sub-grid, & .sub-grid.is-left { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-6); }
  & .sub-grid.is-left .sub-copy { order: 0; }
}
@media (max-width: 560px) {
  & .sub-card { padding: var(--uk-space-4); }
  & .sub-top { grid-template-columns: 72px minmax(0, 1fr); }
  & .sub-photo { width: 72px; height: 72px; }
}
`;

type Step = { icon?: string; title?: string; text?: string };
type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; text?: string; product?: ProductData | null; products?: ProductList | null;
  steps?: Step[]; perks?: { text?: string }[]; purchase_default?: string; layout?: string; tone?: string; pattern?: string; link_label?: string;
  link_href?: string; anchor?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};
type IconName = (typeof ICONS)[number];
const isIcon = (v: unknown): v is IconName => typeof v === 'string' && (ICONS as readonly string[]).includes(v);
const plansOf = (p: ProductData | null | undefined) => (p && typeof p.id === 'string' ? p.purchase?.subscription?.plans ?? [] : []);

// The food pattern: beans, leaves and crumbs drawn in the band's own color (decorative).
function Pattern({ id }: { id: string }) {
  return (
    <svg className="art" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="104" height="104" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <ellipse cx="22" cy="24" rx="7.5" ry="11" transform="rotate(28 22 24)" />
            <path d="M18 15c5 4 2 14 8 18" />
            <path d="M62 72c0-10 7-16 19-16 0 12-8 17-18 17M62 72l10-10" />
          </g>
          <g fill="currentColor">
            <circle cx="74" cy="20" r="2" />
            <circle cx="86" cy="31" r="1.3" />
            <circle cx="30" cy="76" r="1.6" />
            <circle cx="42" cy="88" r="1.1" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// a dark color of the merchant's own can't be read on a dark band: with one the section stands on the page's color, as before
const dim = (c?: string) => !!c && [1, 3, 5].reduce((n, i) => n + parseInt(c.slice(i, i + 2), 16) * (i === 1 ? 0.299 : i === 3 ? 0.587 : 0.114), 0) < 150;

export default function SubscriptionPlans(p: Props) {
  const { t } = p;
  const pid = `pat${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  // the picked product when it sells by subscription, else the list's first that does and can be bought, else its first
  const own = plansOf(p.product).length ? p.product! : null;
  const offered = (Array.isArray(p.products?.items) ? p.products!.items : []).filter((x) => plansOf(x).length);
  const item = own ?? offered.find((x) => x.available) ?? offered.at(0) ?? null;
  const steps = (Array.isArray(p.steps) ? p.steps : []).filter((s) => s && (s.title || s.text));
  const perks = (Array.isArray(p.perks) ? p.perks : []).map((x) => x?.text).filter((x): x is string => !!x);
  if (!item && !p.link_label) return null;
  const colours = sectionColours(p);
  const tone = colours?.background || dim(colours?.color) || dim(colours?.['--uk-color-accent']) ? 'page' : p.tone === 'terracotta' || p.tone === 'oat' || p.tone === 'page' ? p.tone : 'green';
  const dark = tone === 'green' || tone === 'terracotta';
  // on a dark band the text color is the words' own (the card beside them stays light) and the accent color the words' and
  // the card's: the band keeps its color
  const accent = dark ? sectionColours({ accent_colour: p.accent_colour }) : undefined;
  const anchor = (p.anchor ?? '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  const best = item ? Math.max(0, ...plansOf(item).map((x) => (typeof x.savings === 'number' ? x.savings : 0))) : 0;
  const labels = {
    add: t('product.add_to_cart'), sold_out: t('product.sold_out'), unavailable: t('product.unavailable'), preorder: t('product.preorder'), backorder: t('product.backorder'),
    was: t('product.was'), now: t('product.now'), quantity: '', purchase: t('product.purchase_options'), one_time: t('product.one_time'),
    subscribe: t('product.subscribe'), trial: t('product.trial'), save: (percent: number) => t('product.save', { percent }),
    delivered: (every: string) => t('product.delivered', { every }), billed: (every: string) => t('product.billed', { every }),
    payments: (count: number) => t('product.payments', { count }), trial_then: (days: string, price: string) => t('product.trial_then', { days, price }),
    promise: t('product.promise'),
  };
  return (
    <section id={anchor || undefined} className={`sub is-${tone}${dark ? ' is-dark' : ''}`} style={{ ...sectionColours(dark ? {} : p), '--uk-color-highlight': p.background_colour ? 'var(--uk-color-ink)' : undefined }}>
      {p.pattern !== 'hide' ? <Pattern id={pid} /> : null}
      <Container>
        <div className={p.layout === 'left' ? 'sub-grid is-left' : 'sub-grid'} style={{ ...sectionColours({ accent_colour: dark ? p.accent_colour : undefined }) }}>
          <div className="sub-copy" style={{ '--uk-color-bg': dark ? colours?.color : undefined, '--uk-color-accent-text': accent?.['--uk-color-accent'] }}>
            {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
            {p.heading ? <Heading>{p.heading}</Heading> : null}
            {p.text ? <p className="sub-text">{p.text}</p> : null}
            {steps.length ? (
              <ol className="sub-steps">
                {steps.map((s, i) => (
                  <li key={i} className="sub-step">
                    <span className="sub-icon" aria-hidden="true"><Icon name={isIcon(s.icon) ? s.icon : 'check'} size={22} /></span>
                    {s.title ? <strong>{s.title}</strong> : null}
                    {s.text ? <span>{s.text}</span> : null}
                  </li>
                ))}
              </ol>
            ) : null}
            {perks.length ? (
              <ul className="sub-perks">
                {perks.map((x, i) => <li key={i}><Icon name="check" size={16} />{x}</li>)}
              </ul>
            ) : null}
            {p.link_label ? <a className="uk-link sub-link" href={p.link_href || (item ? item.url : '/products')}>{p.link_label}</a> : null}
          </div>
          {item ? (
            <div className="sub-card">
              <div className="sub-top">
                <a className="uk-media sub-photo" href={item.url} tabIndex={-1} aria-hidden="true">
                  {item.image ? <Image image={item.image} alt="" width={192} height={192} sizes="96px" /> : <Icon name="bag" size={32} />}
                </a>
                <div>
                  <h3 className="sub-name"><a href={item.url}>{item.name}</a></h3>
                  <CardRating rating={item.rating} label={(average, count) => t('product.rated', { average, count })} />
                  {best > 0 && t('subscribe.save_up_to') ? <span className="sub-save">{t('subscribe.save_up_to', { percent: best })}</span> : null}
                </div>
              </div>
              <ProductForm product={item} labels={labels} locale={p.site?.locale} purchaseDefault={p.purchase_default === 'one_time' ? 'standard' : 'subscription'} />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
