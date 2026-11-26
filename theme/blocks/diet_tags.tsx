import type { SectionContext, SiteInfo } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: the product's diet tags (vegan, gluten free) as chips, from the attribute the theme
// setting "Diet tags" names. Nothing without them.
export const schema = { label: 'Diet tags', icon: 'tag', fields: [] } as const;

type Props = { site?: SiteInfo; section?: SectionContext };

const norm = (s: string | undefined) => (s ?? '').trim().toLowerCase();

export default function DietTags({ site, section }: Props) {
  const item = sectionProduct(section);
  const setting = site?.theme_settings?.diet_attribute;
  const name = typeof setting === 'string' ? setting : 'Dietary';
  if (!item || !norm(name)) return null;
  const a = (Array.isArray(item.attributes) ? item.attributes : []).find((x) => x && norm(x.name) === norm(name));
  const tags = (a && Array.isArray(a.values) ? a.values : []).filter((v): v is string => typeof v === 'string' && !!v.trim())
    .flatMap((v) => v.trim().split(/\s*[,;·]\s*/)).filter(Boolean).slice(0, 10);
  if (!tags.length) return null;
  return (
    <ul className="po-tags" aria-label={name || undefined}>
      {tags.map((x) => <li key={x} className="po-tag">{x}</li>)}
    </ul>
  );
}
