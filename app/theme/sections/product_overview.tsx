import type { ReactElement } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Heading, Icon, Image, ProductForm, RichText, SellList } from 'ui-kit';

// A food product's page top: its photos beside a buy box made for food. Everything about the product comes from the
// store: name, photos, price and options, subscription plans (Subscribe chosen first when it has them), the line under
// the name and the diet tags (two attributes the merchant names), "Pickup only" (a product tag the merchant names, with
// the merchant's line about collecting), its up-sells ("Goes well with", one-click add), its cross-sells as add-ons in
// the form, its description, bundle items, ingredients and allergens (two attributes, folded), then the merchant's own
// promises and notes for every product. The photo switch, variant prices and the cart drawer are the platform's (the
// ui-kit hooks). Only the page's own product gets the page's h1 and the primary form. Nothing without a product.
// The theme's own settings (site.theme_settings): the diet tags', tasting notes' and pickup tag's names, the choice made
// first, the quantity box, and the store's order cutoff line, shown under the form as the merchant wrote it.
export const schema = {
  label: 'Product (photos and buy box)',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'pairs', type: 'product_list', label: 'Goes well with (the product\'s up-sells)', max: 4, default: { from: 'up_sells', limit: 3 } },
    { id: 'addons', type: 'product_list', label: 'Add-ons in the form (the product\'s cross-sells)', max: 2, default: { from: 'cross_sells', limit: 2 } },
    { id: 'ingredients_attribute', type: 'text', label: 'Ingredients: product attribute', default: 'Ingredients' },
    { id: 'allergens_attribute', type: 'text', label: 'Allergens: product attribute', default: 'Allergens' },
    { id: 'pickup_text', type: 'text', label: 'Line for pickup-only items', default: 'Collect it from our shop.' },
    { id: 'pickup_href', type: 'url', label: 'Link for pickup-only items (your shops)', default: '/#visit' },
    {
      id: 'points', type: 'list', label: 'Promises on every product (your own)', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['leaf', 'clock', 'truck', 'heart', 'check', 'gift'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    {
      id: 'details', type: 'list', label: 'Notes on every product (storage, shipping; put product facts in Swell)', max: 6,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
  ],
  blocks: { types: ['text'], max: 4 },
} as const;

export const styles = `
& .po { padding: var(--uk-space-6) 0 var(--uk-section-sm); }
& .po-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 80px); align-items: start; }
& .po-gallery { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 24px); display: grid; gap: 12px; }
& .po-main { aspect-ratio: 1 / 1; border-radius: var(--uk-radius-lg); }
& .po-thumbs { display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: 10px; margin: 0; padding: 0; list-style: none; }
& .po-thumb { display: block; aspect-ratio: 1 / 1; border-radius: var(--uk-radius-sm); box-shadow: inset 0 0 0 2px transparent; }
& .po-thumb[aria-current="true"] { box-shadow: 0 0 0 2px var(--uk-color-accent); }
& .po-box { display: grid; gap: var(--uk-space-4); }
& .po-box > .uk-heading { margin: 0; }
& .po-box .uk-plans { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); padding-left: 0; gap: 8px; }
& .po-box .uk-plans > .uk-check { align-items: flex-start; padding: 10px 12px; border-radius: var(--uk-radius-sm); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); background: var(--uk-color-surface); }
& .po-box .uk-plans > .uk-check:has(input:checked) { box-shadow: inset 0 0 0 2px var(--uk-color-accent); background: var(--uk-color-accent-soft); }
& .po-box .uk-plans > .uk-check > input { margin-top: 2px; }
& .po-box .uk-plans .uk-option-price { display: block; margin-top: 2px; }
& .po-notes { margin: -4px 0 0; font-size: var(--uk-text-lg); color: var(--uk-color-text-muted); }
& .po-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
& .po-tag { display: inline-flex; align-items: center; min-height: 26px; padding: 0 11px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-highlight) 12%, var(--uk-color-bg)); color: var(--uk-color-highlight); font-size: 13px; font-weight: 700; }
& .po-rating { display: flex; align-items: center; gap: 10px; margin: -4px 0 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .po-rating > span:first-child { display: inline-flex; gap: 2px; color: var(--uk-color-highlight); }
& .po-box .uk-product-price { font-size: var(--uk-text-xl); }
& .po-pickup { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px 12px; align-items: center; margin: 0; padding: var(--uk-space-3) var(--uk-space-4); border-radius: var(--uk-radius-md); background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); font-size: var(--uk-text-sm); }
& .po-pickup .uk-icon { grid-row: span 2; }
& .po-pickup strong { font-weight: 800; }
& .po-pickup a { color: inherit; font-weight: 700; text-underline-offset: 3px; }
& .po-cutoff { display: flex; align-items: center; gap: 8px; margin: 0; font-size: var(--uk-text-sm); font-weight: 700; color: var(--uk-color-ink); }
& .po-cutoff .uk-icon { flex: none; color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .po-sub { margin: 0 0 var(--uk-space-3); font-size: var(--uk-text-sm); font-weight: 800; color: var(--uk-color-heading); }
& .po-points { display: grid; gap: var(--uk-space-3); margin: 0; padding: var(--uk-space-4); border-radius: var(--uk-radius-md); background: var(--uk-color-muted-bg); list-style: none; font-size: var(--uk-text-sm); color: var(--uk-color-ink); }
& .po-points li { display: flex; align-items: center; gap: 10px; }
& .po-points .uk-icon { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .po-desc { color: var(--uk-color-text-muted); }
& .po-desc > :last-child { margin-bottom: 0; }
& .po-folds { border-top: 1px solid var(--uk-color-line); }
& .po-bundle { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
@media (prefers-reduced-motion: no-preference) { & .po-thumb, & .po-box .uk-plans > .uk-check { transition: box-shadow .2s ease, background-color .2s ease; } }
@media (max-width: 900px) {
  & .po-grid { grid-template-columns: minmax(0, 1fr); }
  & .po-gallery { position: static; }
  & .po-thumbs { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 30%; margin: 0 calc(var(--uk-gutter) * -1); padding: 2px var(--uk-gutter); overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; }
  & .po-thumbs li { scroll-snap-align: start; }
}
`;

type Props = {
  blocks?: ReactElement[]; // core text blocks, under the buy box
  t: Translate; site?: SiteInfo; product?: ProductData | null; pairs?: ProductList | null; addons?: ProductList | null;
  ingredients_attribute?: string; allergens_attribute?: string; pickup_text?: string;
  pickup_href?: string; points?: { icon?: string; text?: string }[]; details?: { title?: string; body?: string }[];
};
const ICONS = ['leaf', 'clock', 'truck', 'heart', 'check', 'gift'] as const;
type IconName = (typeof ICONS)[number];
const isIcon = (v: unknown): v is IconName => typeof v === 'string' && (ICONS as readonly string[]).includes(v);
const norm = (s: string | undefined) => (s ?? '').trim().toLowerCase();
function attr(p: ProductData, name: string | undefined, listed = false): string[] {
  const n = norm(name);
  if (!n) return [];
  const a = (Array.isArray(p.attributes) ? p.attributes : []).find((x) => x && norm(x.name) === n);
  const values = a && Array.isArray(a.values) ? a.values.filter((v): v is string => typeof v === 'string' && !!v.trim()).map((v) => v.trim()) : [];
  return listed ? values.flatMap((v) => v.split(/\s*[,;·]\s*/)).filter(Boolean).slice(0, 10) : values;
}

export default function ProductOverview(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <>{p.blocks}</>; // no product: the merchant's text blocks alone
  const own = p.site?.page.kind === 'product' && item.url === p.site.page.path;
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  // the theme's settings (every one, defaults filled in); a value of the wrong kind, or none, is the default
  const ts = p.site?.theme_settings ?? {};
  const words = (id: string, fallback: string) => {
    const v = ts[id];
    return typeof v === 'string' ? v : fallback;
  };
  const tagsAttribute = words('diet_attribute', 'Dietary');
  const pickupTag = words('pickup_tag', 'pickup-only');
  const cutoff = words('order_cutoff', '').trim();
  const notes = attr(item, words('notes_attribute', 'Tasting notes'), true);
  const tags = attr(item, tagsAttribute, true);
  const ingredients = attr(item, p.ingredients_attribute);
  const allergens = attr(item, p.allergens_attribute);
  const pickup = !!norm(pickupTag) && (Array.isArray(item.tags) ? item.tags : []).some((x) => norm(x) === norm(pickupTag));
  const points = (p.points ?? []).filter((x) => x && x.text);
  const details = (p.details ?? []).filter((d) => d && (d.title || d.body));
  const rating = item.rating && t('product.rating') ? item.rating : null;
  const labels = {
    add: t('product.add_to_cart'), sold_out: t('product.sold_out'), unavailable: t('product.unavailable'), preorder: t('product.preorder'), backorder: t('product.backorder'),
    was: t('product.was'), now: t('product.now'), quantity: ts.quantity_box === false ? '' : t('common.quantity'), purchase: t('product.purchase_options'), one_time: t('product.one_time'),
    subscribe: t('product.subscribe'), trial: t('product.trial'), save: (percent: number) => t('product.save', { percent }),
    delivered: (every: string) => t('product.delivered', { every }), billed: (every: string) => t('product.billed', { every }),
    payments: (count: number) => t('product.payments', { count }), trial_then: (days: string, price: string) => t('product.trial_then', { days, price }),
    promise: t('product.promise'), addons: t('product.addons'), addon: (name: string, price: string) => t('product.addon', { name, price }),
  };
  const folds = [
    ingredients.length && t('product_page.ingredients') ? { title: t('product_page.ingredients'), body: ingredients.join(', ') } : null,
    allergens.length && t('product_page.allergens') ? { title: t('product_page.allergens'), body: allergens.join(', ') } : null,
    ...details.map((d) => ({ title: d.title ?? '', body: d.body ?? '' })),
  ].filter((x): x is { title: string; body: string } => !!x);
  const photoName = (i: number, alt: string | undefined) => (alt && alt !== item.name ? alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`);
  return (
    <section className="po">
      <Container>
        <div className="po-grid">
          <div className="po-gallery">
            <div className="uk-media po-main">
              {main ? <Image image={main} sizes="(max-width: 900px) calc(100vw - 48px), 600px" priority variantImage /> : <Icon name="bag" size={72} />}
            </div>
            {photos.length > 1 ? (
              <ul className="po-thumbs" aria-label={t('product_page.photos') || undefined}>
                {photos.map((ph, i) => (
                  <li key={i}>
                    <a href={ph.url} data-site-photo="" aria-current={ph.url === main?.url ? 'true' : undefined} className="uk-media po-thumb">
                      <Image image={ph} alt={photoName(i, ph.alt)} sizes="(max-width: 900px) 30vw, 96px" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="po-box">
            <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, item.category, { name: item.name, url: item.url }]} label={t('navigation.breadcrumb')} />
            <Heading level={own ? 1 : 2} size="xl">{item.name}</Heading>
            {notes.length ? <p className="po-notes">{notes.join(' · ')}</p> : null}
            {rating ? (
              <p className="po-rating">
                <span aria-hidden="true">{Array.from({ length: Math.round(Math.min(5, Math.max(0, rating.average))) }, (_, i) => <Icon key={i} name="star" size={16} />)}</span>
                <span>{t('product.rating', { average: String(Math.round(rating.average * 10) / 10), count: String(rating.count) })}</span>
              </p>
            ) : null}
            {tags.length ? (
              <ul className="po-tags" aria-label={tagsAttribute || undefined}>
                {tags.map((x) => <li key={x} className="po-tag">{x}</li>)}
              </ul>
            ) : null}
            <ProductForm
              product={item} labels={labels} primary={own} locale={p.site?.locale} addons={p.addons}
              purchaseDefault={ts.purchase_default === 'standard' ? 'standard' : 'subscription'}
            />
            {p.blocks}
            {cutoff ? <p className="po-cutoff"><Icon name="clock" size={18} /><span>{cutoff}</span></p> : null}
            {pickup && t('menu.pickup_only') ? (
              <p className="po-pickup">
                <Icon name="pin" size={22} />
                <strong>{t('menu.pickup_only')}</strong>
                <span>
                  {p.pickup_text}
                  {p.pickup_text && p.pickup_href && t('product_page.see_shops') ? ' ' : null}
                  {p.pickup_href && t('product_page.see_shops') ? <a href={p.pickup_href}>{t('product_page.see_shops')}</a> : null}
                </span>
              </p>
            ) : null}
            {p.pairs?.items?.length ? (
              <div>
                {t('product_page.goes_well') ? <h2 className="po-sub">{t('product_page.goes_well')}</h2> : null}
                <SellList list={p.pairs} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') }} />
              </div>
            ) : null}
            {points.length ? (
              <ul className="po-points">
                {points.map((x, i) => <li key={i}><Icon name={isIcon(x.icon) ? x.icon : 'check'} size={18} />{x.text}</li>)}
              </ul>
            ) : null}
            {item.description.length ? <div className="po-desc"><RichText value={item.description} /></div> : null}
            {item.bundle.length && t('product.bundle') ? (
              <div>
                <h2 className="po-sub">{t('product.bundle')}</h2>
                <ul className="po-bundle">
                  {item.bundle.map((b, i) => <li key={i}>{`${b.quantity} × `}{b.url ? <a href={b.url} style={{ color: 'inherit', textUnderlineOffset: 3 }}>{b.name}</a> : b.name}</li>)}
                </ul>
              </div>
            ) : null}
            {folds.length ? (
              <div className="po-folds">
                {folds.map((d, i) => (
                  <details key={i} className="uk-disclosure">
                    <summary>{d.title}<Icon name="chevron" size={18} /></summary>
                    <p style={{ whiteSpace: 'pre-line' }}>{d.body}</p>
                  </details>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
