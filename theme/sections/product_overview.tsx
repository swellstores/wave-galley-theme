import type { ReactElement } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, Image, pricesHiddenFor, ProductInfo } from 'ui-kit';

// A food product's page top: its photos beside a buy box made for food. Everything about the product comes from the
// store. The buy box is blocks (2026-11-25), in the order the merchant sets: by default the trail, the name, the
// tasting line and the diet tags (two attributes the theme settings name), the rating (a reviews app's), the price,
// options, purchase options (Subscribe chosen first unless the block says otherwise), its cross-sells as
// add-ons, the quantity and buy buttons (one product form wherever they sit: ui-kit ProductInfo), the store's order
// cutoff line and "Pickup only" (a product tag the theme setting names, with the merchant's line about collecting), its
// up-sells ("Goes well with", one-click add), the description, bundle items, then folds for ingredients and allergens
// (two attributes); promises, notes (collapsible rows), text and app blocks go anywhere. The buy buttons can be hidden,
// never removed. The photo switch, variant prices and the cart drawer are the platform's (the ui-kit hooks). Only the
// page's own product gets the page's h1 and the primary form. The theme setting "Quantity box" still hides the
// Quantity block. Nothing but the blocks without a product. The retired fields are what blocks hold now; a template
// from before blocks gets the default blocks with its old values carried into them (migrate), and its Purchase options
// block starts on Buy once when the theme setting "Chosen first when a product sells both ways" says so.
export const schema = {
  label: 'Product (photos and buy box)',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'pairs', type: 'product_list', label: 'Goes well with (the product\'s up-sells)', max: 4, retired: true },
    { id: 'addons', type: 'product_list', label: 'Add-ons in the form (the product\'s cross-sells)', max: 2, retired: true },
    { id: 'ingredients_attribute', type: 'text', label: 'Ingredients: product attribute', retired: true },
    { id: 'allergens_attribute', type: 'text', label: 'Allergens: product attribute', retired: true },
    { id: 'pickup_text', type: 'text', label: 'Line for pickup-only items', retired: true },
    { id: 'pickup_href', type: 'url', label: 'Link for pickup-only items (your shops)', retired: true },
    {
      id: 'points', type: 'list', label: 'Promises on every product (your own)', max: 4, retired: true,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['leaf', 'clock', 'truck', 'heart', 'check', 'gift'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
    },
    {
      id: 'details', type: 'list', label: 'Notes on every product (storage, shipping; put product facts in Swell)', max: 6, retired: true,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
    },
  ],
  blocks: {
    types: [
      'product_breadcrumbs', 'product_title', 'tasting_line', 'product_rating', 'diet_tags', 'product_price', 'variant_picker', 'purchase_options', 'product_addons',
      'product_quantity', 'add_to_cart', 'pickup_note', 'goes_well', 'promises', 'product_description', 'bundle_items', 'food_facts', 'collapsible_row',
      'text', 'app_block',
    ],
    max: 30,
    default: [
      { type: 'product_breadcrumbs' }, { type: 'product_title' }, { type: 'tasting_line' }, { type: 'product_rating' }, { type: 'diet_tags' },
      { type: 'product_price' }, { type: 'variant_picker' }, { type: 'purchase_options', props: { first: 'subscribe' } }, { type: 'product_addons', props: { products: { from: 'cross_sells', limit: 2 } } },
      { type: 'product_quantity' }, { type: 'add_to_cart' },
      { type: 'pickup_note', props: { pickup_text: 'Collect it from our shop.', pickup_href: '/#visit' } },
      { type: 'goes_well', props: { products: { from: 'up_sells', limit: 3 } } }, { type: 'product_description' }, { type: 'bundle_items' },
      { type: 'food_facts', props: { ingredients_attribute: 'Ingredients', allergens_attribute: 'Allergens' } },
    ],
    required: ['add_to_cart'],
    migrate: [
      { block: 'purchase_options', when: { $settings: { purchase_default: 'standard' } }, set: { first: 'one_time' } },
      { block: 'product_addons', props: { products: 'addons' } },
      { block: 'pickup_note', props: { pickup_text: 'pickup_text', pickup_href: 'pickup_href' } },
      { block: 'goes_well', props: { products: 'pairs' } },
      { add: 'promises', props: { points: 'points' }, after: 'goes_well' },
      { block: 'food_facts', props: { ingredients_attribute: 'ingredients_attribute', allergens_attribute: 'allergens_attribute' } },
      { add: 'collapsible_row', items: 'details', props: { title: 'title', text: 'body' }, set: { open: 'closed' }, after: 'food_facts' },
    ],
  },
} as const;

export const styles = `
& .no-item{padding:var(--uk-section-sm) 0}
& .no-item:not(:has([data-block]>*)){display:none}
& .no-item [data-block]:empty{display:none}
& .no-item .uk-container>div{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--uk-space-4);max-width:640px}
& .po { padding: var(--uk-space-6) 0 var(--uk-section-sm); }
& .po-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 80px); align-items: start; }
& .po-gallery { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 24px); display: grid; gap: 12px; }
& .po-main { aspect-ratio: 1 / 1; border-radius: var(--uk-radius-lg); }
& .po-thumbs { display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: 10px; margin: 0; padding: 0; list-style: none; }
& .po-thumb { display: block; aspect-ratio: 1 / 1; border-radius: var(--uk-radius-sm); box-shadow: inset 0 0 0 2px transparent; }
& .po-thumb[aria-current="true"] { box-shadow: 0 0 0 2px var(--uk-color-accent); }
& .po-box .uk-product-info > div:not([data-block]):not(.uk-product-rows) { display: grid; gap: var(--uk-space-4); }
& .po-box .uk-product-info > div:not([data-block]) > [data-block]:empty, & .po-box .uk-product-info > div:not([data-block]):not(:has(> [data-block]:not(:empty))) { display: none; }
& .po-box .uk-product-trail { margin-bottom: 0; }
& .po-box [data-block-type="product_title"] > .uk-heading { margin: 0; }
& .po-box .uk-product-info > [data-block-type="product_price"] ~ :is([data-block-type="variant_picker"], [data-block-type="purchase_options"], [data-block-type="product_addons"], [data-block-type="product_quantity"], [data-block-type="add_to_cart"]) { margin-top: calc(var(--uk-space-5) - var(--uk-space-4)); }
& .po-noqty [data-block-type="product_quantity"] { display: none !important; }
& .po-box [data-block-type="pickup_note"] { gap: var(--uk-space-4); }
& .po-box .uk-plans { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); padding-inline-start: 0; gap: 8px; }
& .po-box .uk-plans > .uk-check { align-items: flex-start; padding: 10px 12px; border-radius: var(--uk-radius-sm); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); background: var(--uk-color-surface); }
& .po-box .uk-plans > .uk-check:has(input:checked) { box-shadow: inset 0 0 0 2px var(--uk-color-accent); background: var(--uk-color-accent-soft); }
& .po-box .uk-plans > .uk-check > input { margin-top: 2px; }
& .po-box .uk-plans .uk-option-price { display: block; margin-top: 2px; }
& .po-notes { margin: -4px 0 0; font-size: var(--uk-text-lg); color: var(--uk-color-text-muted); }
& .po-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
& .po-tag { display: inline-flex; align-items: center; min-height: 26px; padding: 0 11px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-highlight) 12%, var(--uk-color-bg)); color: var(--uk-color-highlight); font-size: 13px; font-weight: 700; }
& .po-box [data-block-type="product_rating"] .uk-stars { display: inline-flex; gap: 2px; color: var(--uk-color-highlight); }
& .po-box [data-block-type="product_rating"] .uk-stars svg[fill="none"] { display: none; }
& .po-box .uk-product-price { font-size: var(--uk-text-xl); }
& .po-pickup { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px 12px; align-items: center; margin: 0; padding: var(--uk-space-3) var(--uk-space-4); border-radius: var(--uk-radius-md); background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); font-size: var(--uk-text-sm); }
& .po-pickup .uk-icon { grid-row: span 2; }
& .po-pickup strong { font-weight: 800; }
& .po-pickup a { color: inherit; font-weight: 700; text-underline-offset: 3px; }
& .po-cutoff { display: flex; align-items: center; gap: 8px; margin: 0; font-size: var(--uk-text-sm); font-weight: 700; color: var(--uk-color-ink); }
& .po-cutoff .uk-icon { flex: none; color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .po-sub { margin: 0 0 var(--uk-space-3); font-size: var(--uk-text-sm); font-weight: 800; color: var(--uk-color-heading); }
& .po-box .uk-promises { color: var(--uk-color-ink); }
& .po-box .uk-promise-icon { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .po-box [data-block-type="product_description"] > div { font-size: inherit !important; }
& .po-box [data-block-type="product_description"] > div > :last-child { margin-bottom: 0; }
& .po-folds { border-top: 1px solid var(--uk-color-line); }
& .po-box .uk-product-info > [data-block-type="food_facts"]:not(:empty) + .uk-product-rows { margin-top: calc(-1 * var(--uk-space-4)); border-top: 0; }
& .po-box .uk-bundle-heading { margin-bottom: var(--uk-space-3); font-weight: 800; }
& .po-box .uk-bundle-items { font-size: inherit; }
@media (prefers-reduced-motion: no-preference) { & .po-thumb, & .po-box .uk-plans > .uk-check { transition: box-shadow .2s ease, background-color .2s ease; } }
@media (max-width: 900px) {
  & .po-grid { grid-template-columns: minmax(0, 1fr); }
  & .po-gallery { position: static; }
  & .po-thumbs { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 30%; margin: 0 calc(var(--uk-gutter) * -1); padding: 2px var(--uk-gutter); overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; }
  & .po-thumbs li { scroll-snap-align: start; }
}
`;

type Props = {
  blocks?: ReactElement[]; // the buy box's blocks
  t: Translate; site?: SiteInfo; product?: ProductData | null;
};

export default function ProductOverview(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  // no product (none chosen, or a deleted one): the blocks that need none, within the page's width
  if (!item) return p.blocks ? <section className="no-item"><Container><div>{p.blocks}</div></Container></section> : null;
  const own = p.site?.page.kind === 'product' && item.url === p.site.page.path;
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  const hidden = pricesHiddenFor(p.site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: p.site?.theme_settings?.apply_page });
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
          <div className={p.site?.theme_settings?.quantity_box === false ? 'po-box po-noqty' : 'po-box'}>
            <ProductInfo product={item} primary={own} locale={p.site?.locale} pricesHidden={hidden} blocks={p.blocks} style={{ gap: 'var(--uk-space-4)' }} />
          </div>
        </div>
      </Container>
    </section>
  );
}
