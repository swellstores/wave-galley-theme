import { useId } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, Price, sectionColours } from 'ui-kit';

// Gift cards: the store's own gift card product (Swell's gift card type), drawn as a card in the store's colors with
// the store's name, its amounts (the product's first option's values, else its price) and a link to choose one. The
// product is the one picked here, else the first gift card among the list (by default the store's featured products).
// Nothing when the store sells no gift card.
export const schema = {
  label: 'Gift cards',
  fields: [
    { id: 'product', type: 'product', label: 'Gift card product', help: 'Leave empty to use the first one in the list below.' },
    { id: 'products', type: 'product_list', label: 'Where to look for a gift card', max: 24, default: { from: 'all', sort: 'featured', limit: 24 } },
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Gift cards' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Give a gift card' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'For birthdays, thank-yous and every day in between.' },
    { id: 'button_label', type: 'text', label: 'Button label', default: 'Choose an amount' },
    { id: 'layout', type: 'select', label: 'Card side', options: ['left', 'right'], default: 'left' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'oat', 'paper'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .gc { padding: var(--uk-section-sm) 0; }
& .gc.is-oat { background: var(--uk-color-muted-bg); }
& .gc.is-paper { background: var(--uk-color-surface); }
& .gc-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--uk-space-8); align-items: center; }
& .gc-grid.is-right .gc-visual { order: 2; }
& .gc-card { position: relative; display: grid; align-content: space-between; aspect-ratio: 1.6; max-width: 480px; overflow: hidden; padding: clamp(18px, 3vw, 28px); border-radius: var(--uk-radius-lg); background: var(--uk-color-accent-strong); color: var(--uk-color-on-accent); box-shadow: 0 2px 4px color-mix(in srgb, var(--uk-color-ink) 10%, transparent), 0 28px 56px color-mix(in srgb, var(--uk-color-ink) 22%, transparent); transform: rotate(-3deg); }
& .gc-card .art { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .14; }
& .gc-card > * { position: relative; }
& .gc-store { margin: 0; font-family: var(--uk-font-heading); font-size: clamp(22px, 3vw, 30px); font-weight: 600; line-height: 1.1; }
& .gc-label { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: var(--uk-text-sm); font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--uk-color-on-accent-muted); }
& .gc-text { max-width: 30em; margin: 0; font-size: var(--uk-text-lg); color: var(--uk-color-text-muted); }
& .gc-amounts { display: flex; flex-wrap: wrap; gap: 8px; margin: var(--uk-space-5) 0 0; padding: 0; list-style: none; }
& .gc-amounts li { display: inline-flex; align-items: center; min-height: 36px; padding: 0 14px; border-radius: var(--uk-radius-pill); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); font-weight: 700; font-variant-numeric: tabular-nums; }
& .gc-cta { margin-top: var(--uk-space-6); }
@media (prefers-reduced-motion: no-preference) { & .gc-card { transition: transform .5s cubic-bezier(.2, .7, .2, 1); } }
@media (hover: hover) and (prefers-reduced-motion: no-preference) { & .gc-visual:hover .gc-card { transform: rotate(0deg) translateY(-4px); } }
@media (max-width: 900px) {
  & .gc-grid { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-7); }
  & .gc-grid.is-right .gc-visual { order: 0; }
  & .gc-card { max-width: 400px; margin: 0 auto; }
}
`;

type Props = {
  t: Translate; site?: SiteInfo; product?: ProductData | null; products?: ProductList | null; eyebrow?: string; heading?: string; text?: string; button_label?: string;
  layout?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};
const isCard = (p: ProductData | null | undefined): p is ProductData => !!p && typeof p.id === 'string' && p.type === 'giftcard';

export default function GiftCardBand(p: Props) {
  const { t } = p;
  const pid = `gc${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const item = isCard(p.product) ? p.product : (Array.isArray(p.products?.items) ? p.products!.items : []).find(isCard) ?? null;
  if (!item) return null;
  const amounts = (item.options ?? []).find((o) => o && o.input === 'choice' && Array.isArray(o.values) && o.values.length)?.values.slice(0, 6) ?? [];
  const colours = sectionColours(p);
  const tone = colours?.background ? 'page' : p.tone === 'oat' || p.tone === 'paper' ? p.tone : 'page';
  const store = p.site?.store && !p.site.store.missing ? p.site.store.name : '';
  return (
    <section className={`gc is-${tone}`} style={{ ...sectionColours(p) }}>
      <Container>
        <div className={p.layout === 'right' ? 'gc-grid is-right' : 'gc-grid'}>
          <div className="gc-visual" aria-hidden="true">
            <div className="gc-card">
              <svg className="art" focusable="false">
                <defs>
                  <pattern id={pid} width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
                    <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                      <ellipse cx="18" cy="20" rx="6.5" ry="9.5" transform="rotate(28 18 20)" />
                      <path d="M15 12c4 4 2 12 7 15" />
                      <path d="M48 58c0-8 6-13 15-13 0 9-6 14-14 14M48 58l8-8" />
                    </g>
                    <circle cx="62" cy="16" r="1.7" fill="currentColor" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#${pid})`} />
              </svg>
              <p className="gc-store">{store || item.name}</p>
              <p className="gc-label"><span>{t('gift.card') || item.name}</span><Icon name="gift" size={26} /></p>
            </div>
          </div>
          <div>
            {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
            {p.heading ? <Heading>{p.heading}</Heading> : null}
            {p.text ? <p className="gc-text">{p.text}</p> : null}
            {amounts.length ? (
              <ul className="gc-amounts" aria-label={t('gift.amounts') || undefined}>
                {amounts.map((a) => <li key={a}>{a}</li>)}
              </ul>
            ) : item.price ? <p className="gc-amounts" style={{ display: 'block' }}><Price price={item.price} compare={item.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} /></p> : null}
            {p.button_label ? <div className="gc-cta"><a className="uk-button uk-button--primary" href={item.url}>{p.button_label}<Icon name="arrow" size={18} /></a></div> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
