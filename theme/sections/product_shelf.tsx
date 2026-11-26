import { useId } from 'react';
import type { ReactNode } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { ActiveFilters, Badge, Container, Eyebrow, FilterForm, Heading, Icon, Image, Pagination, Price, QuickAdd, SortSelect, sectionColours, Stars } from 'ui-kit';

// The store's products as a shelf of cards (grid) or as a counter menu (menu): name, a dotted leader and the price on
// one line, the short description under it, a reviews app's rating (stars and the count; nothing without one), the
// product's diet tags, a quick add. Everything comes from the store:
// the list (a category, every product, picked products, the page's own collection or its related products), the diet
// tags and the line under the name (two product attributes the merchant names, e.g. "Dietary" and "Tasting notes"),
// "Subscribe & save 15%" (the product's own subscription plans), "Pickup only" (a product tag the merchant names) and
// "Sold out". Those attribute and tag names, the second photo, quick add and the subscribe line are the theme's own
// settings (theme/config/settings_content.json, site.theme_settings), the same on every shelf and menu.
// The page's own list (a category page) gets its count, sort, filters and page links. Nothing without
// products, except the page's own list, which says it's empty. Several named groups on one menu: the menu board.
export const schema = {
  label: 'Product shelf or menu',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'On the menu' },
    { id: 'text', type: 'textarea', label: 'Text under the heading' },
    { id: 'products', type: 'product_list', label: 'Products', max: 48, filters: true, default: { from: 'all', sort: 'featured', limit: 12 } },
    { id: 'layout', type: 'select', label: 'Layout', options: ['grid', 'menu'], default: 'grid' },
    { id: 'columns', type: 'select', label: 'Columns on wide screens (a menu uses one or two)', options: ['4', '3', '2', '1'], default: '4' },
    { id: 'images', type: 'select', label: 'Photos in the menu layout', options: ['show', 'hide'], default: 'show' },
    { id: 'details', type: 'select', label: 'Short description', options: ['show', 'hide'], default: 'show' },
    { id: 'only', type: 'select', label: 'Show', options: ['all', 'subscriptions'], default: 'all' },
    { id: 'show_filters', type: 'select', label: 'Filters (category pages)', options: ['hide', 'show'], default: 'hide' },
    { id: 'show_sort', type: 'select', label: 'Sort (category pages)', options: ['hide', 'show'], default: 'hide' },
    { id: 'show_count', type: 'select', label: 'Product count (category pages)', options: ['hide', 'show'], default: 'hide' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'oat', 'paper'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .shelf-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: var(--uk-space-6); }
& .shelf-intro { max-width: 40em; margin: 0; color: var(--uk-color-text-muted); }
& .shelf-bar { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; padding-bottom: var(--uk-space-4); border-bottom: 1px solid var(--uk-color-line); }
& .shelf-grid { display: grid; grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); gap: var(--uk-space-7) var(--uk-space-5); margin: 0; padding: 0; list-style: none; }
& .card { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
& .card-link { display: grid; gap: 6px; color: inherit; text-decoration: none; border-radius: var(--uk-radius-md); }
& .card-photo { aspect-ratio: 1 / 1; margin-bottom: 6px; }
& .card-photo .uk-image { transition: none; }
& .card-alt { position: absolute; inset: 0; opacity: 0; }
& .card-alt img { width: 100%; height: 100%; object-fit: cover; }
& .card-badges { position: absolute; top: 10px; left: 10px; z-index: 1; display: flex; flex-wrap: wrap; gap: 6px; }
& .card-badges .uk-badge--sale { color: var(--uk-color-bg); }
& .card-name { margin: 0; font-family: var(--uk-font-heading); font-size: 19px; font-weight: 600; line-height: 1.25; letter-spacing: -.005em; color: var(--uk-color-heading); }
& .card-notes { margin: 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .card-price { margin: 2px 0 0; font-size: var(--uk-text-md); color: var(--uk-color-ink); }
& .stars { display: flex; align-items: center; gap: 6px; margin: 0; font-size: var(--uk-text-xs); font-weight: 600; color: var(--uk-color-text-muted); }
& .tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
& .tag { display: inline-flex; align-items: center; min-height: 24px; padding: 0 10px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-highlight) 12%, var(--uk-color-bg)); color: var(--uk-color-highlight); font-size: 12.5px; font-weight: 700; line-height: 1; }
& .hint { display: inline-flex; align-items: center; gap: 6px; margin: 0; font-size: var(--uk-text-xs); font-weight: 700; color: var(--uk-color-highlight); }
& .card .uk-sell-add { margin-top: auto; }
& .menu-list { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; }
& .menu-item { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 16px; align-items: start; padding: var(--uk-space-4) 0; border-bottom: 1px dashed var(--uk-color-line-strong); }
& .menu-item.no-thumb { grid-template-columns: minmax(0, 1fr); }
& .menu-flat { grid-template-columns: repeat(var(--menu-cols, 2), minmax(0, 1fr)); column-gap: var(--uk-space-8); }
& .menu-thumb { width: 64px; height: 64px; border-radius: var(--uk-radius-pill); }
& .menu-body { display: grid; gap: 4px; min-width: 0; }
& .menu-sub { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 8px 16px; }
& .menu-info { display: grid; gap: 6px; flex: 1 1 220px; min-width: 0; }
& .menu-add { flex: none; }
& .menu-line { display: flex; align-items: baseline; gap: 8px; }
& .menu-name { font-family: var(--uk-font-heading); font-size: 19px; font-weight: 600; line-height: 1.25; color: var(--uk-color-heading); text-decoration: none; }
& .menu-name h3, & .menu-name h4, & .menu-name h2 { margin: 0; font: inherit; color: inherit; }
& .menu-dots { flex: 1 1 24px; min-width: 24px; border-bottom: 2px dotted var(--uk-color-line-strong); transform: translateY(-5px); }
& .menu-price { flex: none; font-weight: 700; color: var(--uk-color-ink); }
& .menu-desc { display: -webkit-box; margin: 0; overflow: hidden; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; }
& .menu-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; }
& .menu-item.is-out .menu-name, & .menu-item.is-out .menu-price { color: var(--uk-color-text-subtle); }
& .menu-add .uk-button { min-height: 38px; padding: 0 16px; }
& .out { font-size: var(--uk-text-xs); font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--uk-color-text-muted); }
& .card-link:focus-visible, & .menu-name:focus-visible { outline: 2px solid var(--uk-color-ink); outline-offset: 4px; }
@media (hover: hover) {
  & .card-link:hover .card-alt { opacity: 1; }
  & .card-link:hover .card-name, & .menu-name:hover { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
}
& .card-link:focus-visible .card-alt { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  & .card-photo .uk-image, & .card-alt { transition: transform .6s cubic-bezier(.2, .7, .2, 1), opacity .35s ease; }
  & .card-link, & .card-name, & .menu-name { transition: color .2s ease, transform .3s ease; }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  & .card-link:hover { transform: translateY(-3px); }
  & .card-link:hover .card-photo .uk-image { transform: scale(1.04); }
}
@media (max-width: 900px) {
  & .shelf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--uk-space-6) var(--uk-space-4); }
  & .menu-flat { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 560px) {
  & .shelf-grid { gap: var(--uk-space-6) var(--uk-space-3); }
  & .card-name { font-size: 17px; }
  & .menu-thumb { width: 56px; height: 56px; }
}
`;

type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; text?: string; products?: ProductList | null; layout?: string;
  columns?: string; images?: string; details?: string; only?: string;
  show_filters?: string; show_sort?: string; show_count?: string; link_label?: string; link_href?: string;
  tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

// An attribute's values by its name (any case), each trimmed; a value typed as a list ("Cherry, cocoa") counts as several.
function attrValues(p: ProductData, name: string | undefined): string[] {
  const n = (name ?? '').trim().toLowerCase();
  if (!n) return [];
  const a = (Array.isArray(p.attributes) ? p.attributes : []).find((x) => x && typeof x.name === 'string' && x.name.trim().toLowerCase() === n);
  if (!a || !Array.isArray(a.values)) return [];
  return a.values.flatMap((v) => (typeof v === 'string' ? v.split(/\s*[,;·]\s*/) : [])).map((v) => v.trim()).filter(Boolean).slice(0, 8);
}
// The best saving of the product's subscription plans (Swell's prices), 0 without one; null when it has no plans.
function planSaving(p: ProductData): number | null {
  const plans = p.purchase?.subscription?.plans ?? [];
  if (!plans.length) return null;
  return Math.max(0, ...plans.map((x) => (typeof x.savings === 'number' ? x.savings : 0)));
}
const hasTag = (p: ProductData, tag: string | undefined) => {
  const want = (tag ?? '').trim().toLowerCase();
  return !!want && (Array.isArray(p.tags) ? p.tags : []).some((x) => typeof x === 'string' && x.trim().toLowerCase() === want);
};
// A reviews app's rating (product.rating): five stars and the count, read out as one line; nothing without a rating.
function Rating({ p, t, className }: { p: ProductData; t: Translate; className: string }) {
  const r = p.rating;
  if (!r || !(r.count > 0)) return null;
  const words = t('product.rated', { average: Math.round(r.average * 10) / 10, count: r.count });
  return (
    <p className={className}>
      <Stars average={r.average} size={14} />
      <span aria-hidden="true">{`(${r.count})`}</span>
      {words ? <span className="uk-visually-hidden">{words}</span> : null}
    </p>
  );
}
// A heading of the given level (2 to 4).
function H({ level, className, children }: { level: number; className?: string; children?: ReactNode }) {
  if (level <= 2) return <h2 className={className}>{children}</h2>;
  return level === 3 ? <h3 className={className}>{children}</h3> : <h4 className={className}>{children}</h4>;
}

export default function ProductShelf(p: Props) {
  const { t } = p;
  const anchor = useId();
  const list = p.products && typeof p.products === 'object' ? p.products : null;
  const all = Array.isArray(list?.items) ? list.items.filter((x) => x && typeof x.id === 'string') : [];
  const items = p.only === 'subscriptions' ? all.filter((x) => planSaving(x) !== null) : all;
  const main = !!list && Array.isArray(list.sort_options) && list.sort_options.length > 0;
  const chosen = main && Array.isArray(list.active_filters) ? list.active_filters.length : 0;
  const none = !items.length && !chosen;
  if (none && (!main || !t('collection.empty'))) return null;
  const menu = p.layout === 'menu';
  const cols = menu ? (p.columns === '1' ? 1 : 2) : Math.max(2, Number(p.columns) || 4);
  const itemLevel = p.heading ? 3 : 2;
  const labels = { add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') };
  const saleWords = { was: t('product.was'), now: t('product.now') };
  // the theme's settings as the platform resolves them (every one, defaults filled in); a value of the wrong kind (or
  // site data without theme settings) is the default
  const ts = p.site?.theme_settings ?? {};
  const words = (id: string, fallback: string) => {
    const v = ts[id];
    return typeof v === 'string' ? v : fallback;
  };
  const tagsAttribute = words('diet_attribute', 'Dietary');
  const notesAttribute = words('notes_attribute', 'Tasting notes');
  const pickupTag = words('pickup_tag', 'pickup-only');
  const showAdd = ts.quick_add !== false;
  const showHint = ts.subscribe_hint !== false;
  const swap = ts.card_photo_hover !== false;
  const sizes = cols >= 4 ? '(max-width: 900px) calc(50vw - 30px), 300px' : cols === 3 ? '(max-width: 900px) calc(50vw - 30px), 400px' : '(max-width: 900px) calc(50vw - 30px), 600px';

  const hint = (x: ProductData) => {
    if (!showHint) return null;
    const save = planSaving(x);
    if (save === null) return null;
    const words = save > 0 ? t('menu.subscribe_save', { percent: save }) : t('menu.subscribe');
    return words ? <p key="hint" className="hint"><Icon name="sparkle" size={14} />{words}</p> : null;
  };
  const tags = (x: ProductData) => {
    const values = attrValues(x, tagsAttribute);
    return values.length ? (
      <ul key="tags" className="tags" aria-label={tagsAttribute || undefined}>
        {values.map((v) => <li key={v} className="tag">{v}</li>)}
      </ul>
    ) : null;
  };
  const sold = (x: ProductData) => !!x.price && !x.available;

  const card = (x: ProductData, i: number) => {
    const second = swap && x.image ? (x.images ?? []).find((im) => im && im.url && im.url !== x.image!.url) : undefined;
    const notes = attrValues(x, notesAttribute);
    const badges = [
      sold(x) && t('product.sold_out') ? <Badge key="s">{t('product.sold_out')}</Badge> : null,
      !sold(x) && x.compare_at && t('product.sale') ? <Badge key="o" tone="sale">{t('product.sale')}</Badge> : null,
      hasTag(x, pickupTag) && t('menu.pickup_only') ? <Badge key="p">{t('menu.pickup_only')}</Badge> : null,
    ].filter(Boolean);
    return (
      <li key={x.id} className="card">
        <a className="card-link" href={x.url}>
          <span className="uk-media card-photo">
            {x.image ? <Image image={x.image} alt="" sizes={sizes} priority={main && i < cols} /> : <Icon name="bag" size={44} />}
            {second ? <span className="card-alt"><Image image={second} alt="" sizes={sizes} /></span> : null}
            {badges.length ? <span className="card-badges">{badges}</span> : null}
          </span>
          <H level={itemLevel} className="card-name">{x.name}</H>
          {notes.length ? <p className="card-notes">{notes.join(' · ')}</p> : null}
          <p className="card-price"><Price price={x.price} compare={x.compare_at} labels={saleWords} /></p>
          <Rating p={x} t={t} className="stars" />
        </a>
        {hint(x)}
        {tags(x)}
        {showAdd ? <QuickAdd product={x} labels={labels} full /> : null}
      </li>
    );
  };

  const row = (x: ProductData) => {
    const out = sold(x);
    const desc = p.details === 'hide' ? '' : x.summary;
    const notes = attrValues(x, notesAttribute);
    const pickup = hasTag(x, pickupTag) && t('menu.pickup_only') ? <span key="p" className="out">{t('menu.pickup_only')}</span> : null;
    const meta = [tags(x), hint(x), pickup].filter(Boolean);
    return (
      <li key={x.id} className={`menu-item${out ? ' is-out' : ''}${p.images === 'hide' ? ' no-thumb' : ''}`}>
        {p.images !== 'hide' ? (
          <a className="uk-media menu-thumb" href={x.url} tabIndex={-1} aria-hidden="true">
            {x.image ? <Image image={x.image} alt="" width={128} height={128} sizes="64px" /> : <Icon name="bag" size={24} />}
          </a>
        ) : null}
        <div className="menu-body">
          <div className="menu-line">
            <a className="menu-name" href={x.url}><H level={itemLevel}>{x.name}</H></a>
            <span className="menu-dots" aria-hidden="true" />
            <span className="menu-price"><Price price={x.price} compare={x.compare_at} labels={saleWords} /></span>
          </div>
          <div className="menu-sub">
            <div className="menu-info">
              {notes.length ? <p className="menu-desc">{notes.join(' · ')}</p> : desc ? <p className="menu-desc">{desc}</p> : null}
              <Rating p={x} t={t} className="stars" />
              {meta.length ? <div className="menu-meta">{meta}</div> : null}
            </div>
            <div className="menu-add">
              {out ? (t('product.sold_out') ? <span className="out">{t('product.sold_out')}</span> : null) : showAdd ? <QuickAdd product={x} labels={labels} /> : null}
            </div>
          </div>
        </div>
      </li>
    );
  };

  const countText = main && p.show_count === 'show' ? t('collection.count', { count: list.total }) : '';
  const filters = main && !none && p.show_filters === 'show' && (list.filters.length > 0 || chosen > 0);
  const fold = filters && !!t('filter.button');
  const form = filters ? (
    <FilterForm list={list} labels={{ apply: t('common.apply'), min: t('filter.min'), max: t('filter.max'), count: t('filter.count_word'), remove: t('filter.remove') }} anchor={anchor} active={!fold} />
  ) : null;
  const head = p.eyebrow || p.heading || p.text || p.link_label;
  const tone = p.tone === 'oat' ? 'var(--uk-color-muted-bg)' : p.tone === 'paper' ? 'var(--uk-color-surface)' : undefined;
  const space = tone ? 'var(--uk-section-md)' : 'var(--uk-section-sm)';


  return (
    <section id={main ? anchor : undefined} style={{ padding: `${head ? space : 'var(--uk-space-6)'} 0 ${space}`, background: tone, ...sectionColours(p) }}>
      <Container>
        {head ? (
          <div className="shelf-head">
            <div>
              {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
              {p.heading ? <Heading>{p.heading}</Heading> : null}
              {p.text ? <p className="shelf-intro">{p.text}</p> : null}
            </div>
            {p.link_label ? <a className="uk-link" href={p.link_href || '/products'}>{p.link_label}</a> : null}
          </div>
        ) : null}
        {none ? <p style={{ margin: 0, color: 'var(--uk-color-text-muted)' }}>{t('collection.empty')}</p> : null}
        {main && !none && (countText || p.show_sort === 'show') ? (
          <div className="shelf-bar">
            {countText ? <p style={{ margin: 0, fontSize: 'var(--uk-text-sm)', color: 'var(--uk-color-text-muted)' }}>{countText}</p> : <span />}
            {p.show_sort === 'show' ? (
              <SortSelect
                list={list}
                anchor={anchor}
                labels={{
                  label: t('sort.label'), apply: t('common.apply'), featured: t('sort.featured'), best_selling: t('sort.best_selling'), newest: t('sort.newest'),
                  price_asc: t('sort.price_low'), price_desc: t('sort.price_high'), name: t('sort.name'),
                }}
              />
            ) : null}
          </div>
        ) : null}
        {form && fold ? (
          // closed even while filters are chosen, so a filtered page opens at its products; the chosen filters'
          // removal links under it
          <>
            <details className="uk-disclosure">
              <summary>
                {chosen ? `${t('filter.button')} (${chosen})` : t('filter.button')}
                <Icon name="chevron" size={18} />
              </summary>
              <div style={{ maxWidth: 640 }}>{form}</div>
            </details>
            <ActiveFilters list={list} labels={{ remove: t('filter.remove') }} anchor={anchor} />
          </>
        ) : form ? <div style={{ padding: 'var(--uk-space-4) 0' }}>{form}</div> : null}
        {items.length ? (
          <div style={{ marginTop: main && (countText || form || p.show_sort === 'show') ? 'var(--uk-space-6)' : undefined, '--cols': String(cols), '--menu-cols': String(cols) } as Record<string, string>}>
            {menu ? <ul className="menu-list menu-flat">{items.map(row)}</ul> : <ul className="shelf-grid">{items.map(card)}</ul>}
          </div>
        ) : !none && t('filter.empty') ? (
          <p style={{ margin: 'var(--uk-space-7) 0 0', color: 'var(--uk-color-text-muted)' }}>{t('filter.empty')}</p>
        ) : null}
        {main && list.pages > 1 && (list.prev_url || list.next_url) ? (
          <div style={{ marginTop: 'var(--uk-space-7)' }}>
            <Pagination list={list} prev={t('pagination.previous')} next={t('pagination.next')} label={t('pagination.label')} page={t('pagination.page')} of={t('pagination.of')} anchor={anchor} />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
