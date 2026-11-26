import type { SectionContext, Translate } from 'ui-kit';
import { Icon, sectionProduct } from 'ui-kit';

// A product section's block: the product's ingredients and allergens (two attributes, by name), each in a fold that
// opens. Nothing for a product with neither.
export const schema = {
  label: 'Ingredients and allergens',
  icon: 'list',
  fields: [
    { id: 'ingredients_attribute', type: 'text', label: 'Ingredients: product attribute', default: 'Ingredients' },
    { id: 'allergens_attribute', type: 'text', label: 'Allergens: product attribute', default: 'Allergens' },
  ],
} as const;

type Props = { t: Translate; section?: SectionContext; ingredients_attribute?: string; allergens_attribute?: string };

const norm = (s: string | undefined) => (s ?? '').trim().toLowerCase();

export default function FoodFacts({ t, section, ingredients_attribute, allergens_attribute }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const attr = (name: string | undefined): string[] => {
    const n = norm(name);
    if (!n) return [];
    const a = (Array.isArray(item.attributes) ? item.attributes : []).find((x) => x && norm(x.name) === n);
    return a && Array.isArray(a.values) ? a.values.filter((v): v is string => typeof v === 'string' && !!v.trim()).map((v) => v.trim()) : [];
  };
  const ingredients = attr(ingredients_attribute);
  const allergens = attr(allergens_attribute);
  const folds = [
    ingredients.length && t('product_page.ingredients') ? { title: t('product_page.ingredients'), body: ingredients.join(', ') } : null,
    allergens.length && t('product_page.allergens') ? { title: t('product_page.allergens'), body: allergens.join(', ') } : null,
  ].filter((x): x is { title: string; body: string } => !!x);
  if (!folds.length) return null;
  return (
    <div className="po-folds">
      {folds.map((d, i) => (
        <details key={i} className="uk-disclosure">
          <summary>{d.title}<Icon name="chevron" size={18} /></summary>
          <p style={{ whiteSpace: 'pre-line' }}>{d.body}</p>
        </details>
      ))}
    </div>
  );
}
