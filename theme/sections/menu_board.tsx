import type { ReactNode } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { CardRating, Container, Eyebrow, Heading, Icon, Image, Price, QuickAdd, sectionColours, safeUrl } from 'ui-kit';

// A counter menu: up to four named groups (Coffee, Pastries, Breads, Cakes), each its own list of the store's products
// (a category, picked products, the newest or best selling), side by side on wide screens. Each item: a small round
// photo, its name, a dotted leader and the price, the line under the name (a product attribute the merchant names, e.g.
// Tasting notes, else the start of its description), its rating (a reviews app's), its diet tags (another attribute, e.g. Dietary), "Subscribe & save"
// (its own plans), "Pickup only" (a product tag the merchant names), and a quick add, or "Sold out". The first group
// always shows; groups 2 to 4 show once they have a name (so an unused group stays out, even where the editor fills an
// unset list with samples). A group with no products is left out; nothing at all without products. The attribute and
// tag names, quick add and the subscribe line are the theme's own settings (site.theme_settings), as on the shelves.
export const schema = {
  label: 'Menu board',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: '' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'On the menu' },
    { id: 'text', type: 'textarea', label: 'Text under the heading' },
    { id: 'group1_heading', type: 'text', label: 'Group 1: name', default: 'Popular' },
    { id: 'group1_products', type: 'product_list', label: 'Group 1: products', max: 24, default: { from: 'all', sort: 'best_selling', limit: 4 } },
    { id: 'group2_heading', type: 'text', label: 'Group 2: name', default: 'New', help: 'The group shows once it has a name.' },
    { id: 'group2_products', type: 'product_list', label: 'Group 2: products', max: 24, default: { from: 'all', sort: 'newest', limit: 4 } },
    { id: 'group3_heading', type: 'text', label: 'Group 3: name', help: 'The group shows once it has a name.' },
    { id: 'group3_products', type: 'product_list', label: 'Group 3: products', max: 24 },
    { id: 'group4_heading', type: 'text', label: 'Group 4: name', help: 'The group shows once it has a name.' },
    { id: 'group4_products', type: 'product_list', label: 'Group 4: products', max: 24 },
    { id: 'columns', type: 'select', label: 'Groups side by side on wide screens', options: ['2', '1'], default: '2' },
    { id: 'images', type: 'select', label: 'Photos', options: ['show', 'hide'], default: 'show' },
    { id: 'details', type: 'select', label: 'Line under the name', options: ['show', 'hide'], default: 'show' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'oat', 'paper'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .mb-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: var(--uk-space-6); }
& .mb-head > div { min-width: 0; overflow-wrap: anywhere; }
& .mb-intro { max-width: 40em; margin: 0; color: var(--uk-color-text-muted); }
& .mb { display: grid; grid-template-columns: repeat(auto-fill, minmax(max(min(300px, 100%), (100% - (var(--cols, 2) - 1) * var(--uk-space-8)) / var(--cols, 2)), 1fr)); gap: var(--uk-space-7) var(--uk-space-8); align-items: start; }
& .mb-group-head { display: flex; align-items: center; gap: 14px; margin: 0 0 var(--uk-space-2); }
& .mb-group-head h3, & .mb-group-head h2 { min-width: 0; margin: 0; overflow-wrap: anywhere; font-family: var(--uk-font-heading); font-size: var(--uk-heading-md); font-weight: 600; line-height: 1.15; color: var(--uk-color-heading); }
& .mb-group-head::after { content: ""; flex: 1; height: 1.5px; background: var(--uk-color-line-strong); }
& .mb-list { margin: 0; padding: 0; list-style: none; }
& .mb-item { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 16px; align-items: start; padding: var(--uk-space-4) 0; border-bottom: 1px dashed var(--uk-color-line-strong); }
& .mb-item.no-thumb { grid-template-columns: minmax(0, 1fr); }
& .mb-item:last-child { border-bottom: 0; }
& .mb-thumb { width: 64px; height: 64px; border-radius: var(--uk-radius-pill); }
& .mb-body { display: grid; gap: 4px; min-width: 0; }
& .mb-sub { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 8px 16px; }
& .mb-info { display: grid; gap: 6px; flex: 1 1 220px; min-width: 0; }
& .uk-card-rating { margin: 0; font-weight: 600; line-height: inherit; }
& .mb-add { flex: none; }
& .mb-line { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; }
& .mb-name { flex: 1000 1 7em; max-width: max-content; min-width: 0; overflow-wrap: anywhere; font-family: var(--uk-font-heading); font-size: 19px; font-weight: 600; line-height: 1.25; color: var(--uk-color-heading); text-decoration: none; border-radius: 4px; }
& .mb-name h3, & .mb-name h4, & .mb-name h2 { margin: 0; font: inherit; color: inherit; }
& .mb-dots { flex: 1 1 24px; min-width: 24px; border-bottom: 2px dotted var(--uk-color-line-strong); transform: translateY(-5px); }
& .mb-end { display: flex; flex: 1 0 auto; align-items: baseline; gap: 8px; max-width: 100%; }
& .mb-price { flex: 0 1 auto; min-width: 0; font-weight: 700; color: var(--uk-color-ink); }
& .mb-desc { display: -webkit-box; margin: 0; overflow: hidden; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; }
& .mb-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; }
& .mb-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
& .mb-tag { display: inline-flex; align-items: center; min-height: 24px; padding: 0 10px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-highlight) 12%, var(--uk-color-bg)); color: var(--uk-color-highlight); font-size: 12.5px; font-weight: 700; line-height: 1; }
& .mb-hint { display: inline-flex; align-items: center; gap: 6px; margin: 0; font-size: var(--uk-text-xs); font-weight: 700; color: var(--uk-color-highlight); }
& .mb-flag { font-size: var(--uk-text-xs); font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--uk-color-text-muted); }
& .mb-item.is-out .mb-name, & .mb-item.is-out .mb-price { color: var(--uk-color-text-subtle); }
& .mb-add .uk-button { min-height: 38px; padding: 0 16px; }
& .mb-name:focus-visible { outline: 2px solid var(--uk-color-ink); outline-offset: 4px; }
@media (hover: hover) { & .mb-name:hover { color: var(--uk-color-accent-text, var(--uk-color-accent)); } }
@media (prefers-reduced-motion: no-preference) { & .mb-name { transition: color .2s ease; } }
@media (max-width: 900px) { & .mb { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-6); } }
@media (max-width: 560px) {
  & .mb-thumb { width: 56px; height: 56px; }
  & .mb-name { font-size: 17px; }
}
`;

type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; text?: string;
  group1_heading?: string; group1_products?: ProductList | null; group2_heading?: string; group2_products?: ProductList | null;
  group3_heading?: string; group3_products?: ProductList | null; group4_heading?: string; group4_products?: ProductList | null;
  columns?: string; images?: string; details?: string;
  link_label?: string; link_href?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

const norm = (s: string | undefined) => (s ?? '').trim().toLowerCase();
// An attribute's values by its name (any case), each trimmed; a value typed as a list ("Cherry, cocoa") counts as several.
function attrValues(p: ProductData, name: string | undefined): string[] {
  const n = norm(name);
  if (!n) return [];
  const a = (Array.isArray(p.attributes) ? p.attributes : []).find((x) => x && norm(x.name) === n);
  if (!a || !Array.isArray(a.values)) return [];
  return a.values.flatMap((v) => (typeof v === 'string' ? v.split(/\s*[,;·]\s*/) : [])).map((v) => v.trim()).filter(Boolean).slice(0, 8);
}
function planSaving(p: ProductData): number | null {
  const plans = p.purchase?.subscription?.plans ?? [];
  if (!plans.length) return null;
  return Math.max(0, ...plans.map((x) => (typeof x.savings === 'number' ? x.savings : 0)));
}
// A heading of the given level (2 to 4).
function H({ level, children }: { level: number; children?: ReactNode }) {
  if (level <= 2) return <h2>{children}</h2>;
  return level === 3 ? <h3>{children}</h3> : <h4>{children}</h4>;
}
const itemsOf = (l: ProductList | null | undefined) => (Array.isArray(l?.items) ? l!.items.filter((x) => x && typeof x.id === 'string') : []);

export default function MenuBoard(p: Props) {
  const { t } = p;
  const groups = [
    { name: p.group1_heading ?? '', items: itemsOf(p.group1_products) },
    { name: p.group2_heading ?? '', items: itemsOf(p.group2_products) },
    { name: p.group3_heading ?? '', items: itemsOf(p.group3_products) },
    { name: p.group4_heading ?? '', items: itemsOf(p.group4_products) },
  ].filter((g, i) => g.items.length && (i === 0 || g.name.trim()));
  if (!groups.length) return null;
  const base = p.heading ? 3 : 2;
  const named = groups.some((g) => g.name);
  const itemLevel = named ? base + 1 : base;
  const labels = { add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') };
  const saleWords = { was: t('product.was'), now: t('product.now') };
  const cols = p.columns === '1' || groups.length === 1 ? 1 : 2;
  const tone = p.tone === 'oat' ? 'var(--uk-color-muted-bg)' : p.tone === 'paper' ? 'var(--uk-color-surface)' : undefined;
  const link = { href: safeUrl(p.link_href) || '/products' };
  const head = p.eyebrow || p.heading || p.text || p.link_label;
  // the theme's settings (every one, defaults filled in); a value of the wrong kind, or none, is the default
  const ts = p.site?.theme_settings ?? {};
  const words = (id: string, fallback: string) => {
    const v = ts[id];
    return typeof v === 'string' ? v : fallback;
  };
  const tagsAttribute = words('diet_attribute', 'Dietary');
  const notesAttribute = words('notes_attribute', 'Tasting notes');
  const pickupTag = words('pickup_tag', 'pickup-only');

  const row = (x: ProductData) => {
    const out = !!x.price && !x.available;
    const notes = p.details === 'hide' ? [] : attrValues(x, notesAttribute);
    const desc = p.details === 'hide' || notes.length ? '' : x.summary;
    const tags = attrValues(x, tagsAttribute);
    const save = ts.subscribe_hint === false ? null : planSaving(x);
    const hint = save === null ? '' : save > 0 ? t('menu.subscribe_save', { percent: save }) : t('menu.subscribe');
    const pickup = !!norm(pickupTag) && (Array.isArray(x.tags) ? x.tags : []).some((y) => norm(y) === norm(pickupTag)) && t('menu.pickup_only');
    return (
      <li key={x.id} className={`mb-item${out ? ' is-out' : ''}${p.images === 'hide' ? ' no-thumb' : ''}`}>
        {p.images !== 'hide' ? (
          <a className="uk-media mb-thumb" href={x.url} tabIndex={-1} aria-hidden="true">
            {x.image ? <Image image={x.image} alt="" width={128} height={128} sizes="64px" /> : <Icon name="bag" size={24} />}
          </a>
        ) : null}
        <div className="mb-body">
          <div className="mb-line">
            <a className="mb-name" href={x.url}><H level={itemLevel}>{x.name}</H></a>
            <span className="mb-end">
              <span className="mb-dots" aria-hidden="true" />
              <span className="mb-price"><Price price={x.price} compare={x.compare_at} labels={saleWords} /></span>
            </span>
          </div>
          <div className="mb-sub">
            <div className="mb-info">
              {notes.length ? <p className="mb-desc">{notes.join(' · ')}</p> : desc ? <p className="mb-desc">{desc}</p> : null}
              <CardRating rating={x.rating} label={(average, count) => t('product.rated', { average, count })} />
              {tags.length || hint || pickup ? (
                <div className="mb-meta">
                  {tags.length ? <ul className="mb-tags" aria-label={tagsAttribute || undefined}>{tags.map((v) => <li key={v} className="mb-tag">{v}</li>)}</ul> : null}
                  {hint ? <p className="mb-hint"><Icon name="sparkle" size={14} />{hint}</p> : null}
                  {pickup ? <span className="mb-flag">{pickup}</span> : null}
                </div>
              ) : null}
            </div>
            <div className="mb-add">
              {out ? (t('product.sold_out') ? <span className="mb-flag">{t('product.sold_out')}</span> : null) : ts.quick_add !== false ? <QuickAdd product={x} labels={labels} /> : null}
            </div>
          </div>
        </div>
      </li>
    );
  };

  return (
    <section style={{ padding: 'var(--uk-section-sm) 0', background: tone, ...sectionColours(p), '--uk-color-highlight': p.background_colour ? 'var(--uk-color-ink)' : undefined }}>
      <Container>
        {head ? (
          <div className="mb-head">
            <div>
              {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
              {p.heading ? <Heading>{p.heading}</Heading> : null}
              {p.text ? <p className="mb-intro">{p.text}</p> : null}
            </div>
            {p.link_label ? <a className="uk-link" href={link.href}>{p.link_label}</a> : null}
          </div>
        ) : null}
        <div className="mb" style={{ '--cols': String(cols) } as Record<string, string>}>
          {groups.map((g, i) => (
            <div key={i}>
              {g.name ? <div className="mb-group-head"><H level={base}>{g.name}</H></div> : null}
              <ul className="mb-list">{g.items.map(row)}</ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
