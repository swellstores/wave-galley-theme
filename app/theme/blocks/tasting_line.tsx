import type { SectionContext, SiteInfo } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: the product's tasting notes on one line ("Cocoa · cherry · caramel"), from the attribute
// the theme setting "Tasting notes" names. Nothing without them.
export const schema = { label: 'Tasting notes line', icon: 'text', fields: [] } as const;

type Props = { site?: SiteInfo; section?: SectionContext };

const norm = (s: string | undefined) => (s ?? '').trim().toLowerCase();

export default function TastingLine({ site, section }: Props) {
  const item = sectionProduct(section);
  const setting = site?.theme_settings?.notes_attribute;
  const n = norm(typeof setting === 'string' ? setting : 'Tasting notes');
  if (!item || !n) return null;
  const a = (Array.isArray(item.attributes) ? item.attributes : []).find((x) => x && norm(x.name) === n);
  const notes = (a && Array.isArray(a.values) ? a.values : []).filter((v): v is string => typeof v === 'string' && !!v.trim())
    .flatMap((v) => v.trim().split(/\s*[,;·]\s*/)).filter(Boolean).slice(0, 10);
  if (!notes.length) return null;
  return <p className="po-notes">{notes.join(' · ')}</p>;
}
