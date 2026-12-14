import type { SectionContext, SiteInfo, Translate } from 'ui-kit';
import { Icon, sectionProduct } from 'ui-kit';

// A product section's block: the store's order cutoff line (the theme setting "Order cutoff", as the merchant wrote it,
// with a clock), then "Pickup only" for a product with the pickup tag (the theme setting "Pickup-only tag"), with the
// merchant's line about collecting it and a link to the shops. Nothing without either.
export const schema = {
  label: 'Order cutoff and pickup',
  icon: 'package',
  fields: [
    { id: 'pickup_text', type: 'text', label: 'Line for pickup-only items', default: 'Collect it from our shop.' },
    { id: 'pickup_href', type: 'url', label: 'Link for pickup-only items', help: 'Points to your shops.', default: '/#visit' },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext; pickup_text?: string; pickup_href?: string };

const norm = (s: string | undefined) => (s ?? '').trim().toLowerCase();

export default function PickupNote({ t, site, section, pickup_text, pickup_href }: Props) {
  const item = sectionProduct(section);
  const v = site?.theme_settings?.pickup_tag;
  const tag = norm(typeof v === 'string' ? v : 'pickup-only');
  const pickup = !!item && !!tag && (Array.isArray(item.tags) ? item.tags : []).some((x) => norm(x) === tag);
  const c = site?.theme_settings?.order_cutoff;
  const cutoff = typeof c === 'string' ? c.trim() : '';
  const note = pickup && !!t('menu.pickup_only');
  if (!cutoff && !note) return null;
  return (
    <>
    {cutoff ? <p className="po-cutoff"><Icon name="clock" size={18} /><span>{cutoff}</span></p> : null}
    {note ? (
    <p className="po-pickup">
      <Icon name="pin" size={22} />
      <strong>{t('menu.pickup_only')}</strong>
      <span>
        {pickup_text}
        {pickup_text && pickup_href && t('product_page.see_shops') ? ' ' : null}
        {pickup_href && t('product_page.see_shops') ? <a href={pickup_href}>{t('product_page.see_shops')}</a> : null}
      </span>
    </p>
    ) : null}
    </>
  );
}
