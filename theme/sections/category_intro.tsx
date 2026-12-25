import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Image, RichText, sectionColours } from 'ui-kit';

// A category page's opening, from the category itself: the trail (Home › its parent › it), its name, its description,
// its photo beside them, and its subcategories as chips to jump to (the menu's sections: Breads, Pastries, Cakes). On the
// all-products page, or without a category, the heading and text set here. Nothing when both are empty.
export const schema = {
  label: 'Category introduction',
  fields: [
    { id: 'collection', type: 'collection', label: 'Category', default: 'current' },
    { id: 'heading', type: 'text', label: 'Heading', help: 'Shown when the page has no category.', default: 'The menu' },
    { id: 'text', type: 'textarea', label: 'Text', help: 'Shown when the page has no category.' },
    { id: 'show_image', type: 'select', label: 'Category photo', options: ['show', 'hide'], default: 'show' },
    { id: 'show_children', type: 'select', label: 'Subcategories', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Background', options: ['oat', 'page'], default: 'oat' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .ci { padding: var(--uk-space-6) 0 var(--uk-space-7); }
& .ci.is-oat { background: var(--uk-color-muted-bg); }
& .ci-grid { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--uk-space-6); align-items: center; }
& .ci-title { margin: var(--uk-space-3) 0 var(--uk-space-3); font-family: var(--uk-font-heading); font-size: var(--uk-heading-xl); font-weight: var(--uk-font-heading-weight, 600); line-height: 1.04; letter-spacing: -.02em; color: var(--uk-color-heading); }
& .ci-text { max-width: 40em; color: var(--uk-color-text-muted); }
& .ci-text > :last-child { margin-bottom: 0; }
& .ci-photo { width: clamp(120px, 22vw, 280px); aspect-ratio: 1; border-radius: 50%; }
& .ci-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: var(--uk-space-5) 0 0; padding: 0; list-style: none; }
& .ci-chips a { display: inline-flex; align-items: center; min-height: 40px; padding: 0 18px; border-radius: var(--uk-radius-pill); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line-strong); color: var(--uk-color-ink); font-size: var(--uk-text-sm); font-weight: 700; text-decoration: none; }
@media (hover: hover) { & .ci-chips a:hover { box-shadow: inset 0 0 0 1.5px var(--uk-color-accent); color: var(--uk-color-accent-text, var(--uk-color-accent)); } }
@media (prefers-reduced-motion: no-preference) { & .ci-chips a { transition: box-shadow .2s ease, color .2s ease; } }
@media (max-width: 700px) {
  & .ci-grid { grid-template-columns: minmax(0, 1fr); }
  & .ci-photo { display: none; }
  & .ci-chips { flex-wrap: nowrap; margin-inline-end: calc(var(--uk-gutter) * -1); padding-inline-end: var(--uk-gutter); overflow-x: auto; scrollbar-width: none; }
  & .ci-chips li { flex: none; }
}
`;

type Props = {
  t: Translate; site?: SiteInfo; collection?: CollectionData | null; heading?: string; text?: string; show_image?: string; show_children?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export default function CategoryIntro(p: Props) {
  const { t } = p;
  const c = p.collection && typeof p.collection === 'object' ? p.collection : null;
  const title = c ? c.name : p.heading;
  const hasText = c ? Array.isArray(c.description) && c.description.length > 0 : !!p.text;
  if (!title && !hasText) return null;
  const image = c && p.show_image !== 'hide' ? c.image : null;
  const children = c && p.show_children !== 'hide' && Array.isArray(c.children) ? c.children.filter((x) => x && x.name && x.url) : [];
  const colours = sectionColours(p);
  const listPage = p.site?.page.kind === 'collection';
  return (
    <section className={!colours?.background && p.tone !== 'page' ? 'ci is-oat' : 'ci'} style={{ ...sectionColours(p) }}>
      <Container>
        <div className="ci-grid">
          <div>
            {c ? <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, c.parent, { name: c.name, url: c.url }]} label={t('navigation.breadcrumb')} /> : null}
            {title ? (listPage ? <h1 className="ci-title">{title}</h1> : <h2 className="ci-title">{title}</h2>) : null}
            {c ? (hasText ? <div className="ci-text"><RichText value={c.description} /></div> : null) : p.text ? <p className="ci-text">{p.text}</p> : null}
            {children.length ? (
              <ul className="ci-chips" aria-label={t('collection.subcategories') || undefined}>
                {children.map((x) => <li key={x.slug}><a href={x.url}>{x.name}</a></li>)}
              </ul>
            ) : null}
          </div>
          {image ? <div className="uk-media ci-photo"><Image image={image} alt="" sizes="280px" priority /></div> : null}
        </div>
      </Container>
    </section>
  );
}
