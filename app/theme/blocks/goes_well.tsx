import type { ProductList, SiteInfo, Translate } from 'ui-kit';
import { SellList } from 'ui-kit';

// A product section's block: "Goes well with", products that go with it (its up-sells by default), each with one-click
// add. Nothing without any.
export const schema = {
  label: 'Goes well with',
  icon: 'grid',
  fields: [
    { id: 'products', type: 'product_list', label: 'Products', help: 'The product\'s up-sells.', max: 4, default: { from: 'up_sells', limit: 3 } },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; products?: ProductList | null };

export default function GoesWell({ t, products }: Props) {
  if (!products?.items?.length) return null;
  return (
    <div>
      {t('product_page.goes_well') ? <h2 className="po-sub">{t('product_page.goes_well')}</h2> : null}
      <SellList list={products} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out'), rating: (average, count) => t('product.rated', { average, count }) }} />
    </div>
  );
}
