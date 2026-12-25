import type { PostData, PostList, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Container, DateText, Eyebrow, Heading, Icon, Image, SellList, sectionColours, safeUrl } from 'ui-kit';

// From the kitchen: the store's latest post (a recipe, a brew guide, a note from the bakery) large, with its photo, date,
// title and summary, the products the merchant picks for it beside it, each with a one-click add ("Shop the
// ingredients", switched on here), and the next posts below as small cards. Posts and products come from the store (a
// blog, or the latest posts; picked products). Nothing without a post. A post without a photo gets the theme's placeholder
// art in its media box, in the store's colors, like every other image box (2026-11-23 usability test: a plain block).
export const schema = {
  label: 'Recipe and journal feature',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'From the kitchen' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Recipes and stories' },
    { id: 'posts', type: 'blog_posts', label: 'Posts', help: 'The first one is featured.', max: 3, default: { from: 'latest', limit: 3 } },
    { id: 'shop', type: 'select', label: 'Products to buy beside the featured post', options: ['hide', 'show'], default: 'hide' },
    { id: 'products', type: 'product_list', label: 'Those products', max: 4 },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'All posts' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/blogs' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'oat', 'paper'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .rf-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: var(--uk-space-6); }
& .rf-head > div { min-width: 0; overflow-wrap: anywhere; }
& .rf-main { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: var(--uk-space-7); align-items: start; }
& .rf-photo { display: block; aspect-ratio: 4 / 3; border-radius: var(--uk-radius-lg); }
& .rf-art { aspect-ratio: 4 / 3; border-radius: var(--uk-radius-lg); }
& .rf-date { margin: 0 0 var(--uk-space-2); font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .rf-title { margin: 0 0 var(--uk-space-3); font-family: var(--uk-font-heading); font-size: var(--uk-heading-md); font-weight: 600; line-height: 1.15; }
& .rf-title a, & .rf-card-title a { color: var(--uk-color-heading); text-decoration: none; }
& .rf-summary { margin: 0 0 var(--uk-space-4); color: var(--uk-color-text-muted); }
& .rf-shop { margin-top: var(--uk-space-5); padding-top: var(--uk-space-5); border-top: 1px dashed var(--uk-color-line-strong); }
& .rf-shop h4 { margin: 0 0 var(--uk-space-3); font-size: var(--uk-text-sm); font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--uk-color-text-muted); }
& .rf-more { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--uk-space-5); margin: var(--uk-space-7) 0 0; padding: 0; list-style: none; }
& .rf-card { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: var(--uk-space-4); align-items: center; }
& .rf-card .uk-media { aspect-ratio: 1; border-radius: var(--uk-radius-md); }
& .rf-card-title { margin: 4px 0 0; font-family: var(--uk-font-heading); font-size: 19px; font-weight: 600; line-height: 1.25; }
& .rf-card p { margin: 0; font-size: var(--uk-text-xs); color: var(--uk-color-text-muted); }
@media (hover: hover) { & .rf-title a:hover, & .rf-card-title a:hover { color: var(--uk-color-accent-text, var(--uk-color-accent)); } }
@media (prefers-reduced-motion: no-preference) { & .rf-title a, & .rf-card-title a { transition: color .2s ease; } }
@media (max-width: 900px) {
  & .rf-main { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-5); }
  & .rf-more { grid-template-columns: minmax(0, 1fr); }
  & .rf-card { grid-template-columns: 96px minmax(0, 1fr); }
}
`;

type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; posts?: PostList | null; shop?: string; products?: ProductList | null; link_label?: string; link_href?: string;
  tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

export default function RecipeFeature(p: Props) {
  const { t } = p;
  const posts = (Array.isArray(p.posts?.items) ? p.posts!.items : []).filter((x): x is PostData => !!x && typeof x.url === 'string');
  const first = posts.at(0);
  if (!first) return null;
  const rest = posts.slice(1, 3);
  const tone = p.tone === 'oat' ? 'var(--uk-color-muted-bg)' : p.tone === 'paper' ? 'var(--uk-color-surface)' : undefined;
  const link = { href: safeUrl(p.link_href) || '/blogs' };
  const level = p.heading ? 3 : 2;
  const labels = { add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out'), rating: (average: number, count: number) => t('product.rated', { average, count }) };
  return (
    <section style={{ padding: 'var(--uk-section-sm) 0', background: tone, ...sectionColours(p) }}>
      <Container>
        {p.eyebrow || p.heading || p.link_label ? (
          <div className="rf-head">
            <div>
              {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
              {p.heading ? <Heading>{p.heading}</Heading> : null}
            </div>
            {p.link_label ? <a className="uk-link" href={link.href}>{p.link_label}</a> : null}
          </div>
        ) : null}
        <div className="rf-main">
          {first.image ? (
            <a className="uk-media rf-photo" href={first.url} tabIndex={-1} aria-hidden="true"><Image image={first.image} alt="" sizes="(max-width: 900px) calc(100vw - 48px), 600px" /></a>
          ) : (
            <div className="uk-media rf-art" aria-hidden="true"><span className="uk-media-icon" style={{ display: 'inline-grid', color: 'var(--uk-color-accent)' }}><Icon name="leaf" size={56} /></span></div>
          )}
          <div>
            {first.published_at ? <p className="rf-date"><DateText iso={first.published_at} locale={p.site?.locale} /></p> : null}
            {level === 2 ? <h2 className="rf-title"><a href={first.url}>{first.title}</a></h2> : <h3 className="rf-title"><a href={first.url}>{first.title}</a></h3>}
            {first.summary ? <p className="rf-summary">{first.summary}</p> : null}
            {t('kitchen.read_more') ? <a className="uk-link" href={first.url}>{t('kitchen.read_more')}<span className="uk-visually-hidden">{`: ${first.title}`}</span></a> : null}
            {p.shop === 'show' && p.products?.items?.length ? (
              <div className="rf-shop">
                {t('kitchen.shop') ? <h4>{t('kitchen.shop')}</h4> : null}
                <SellList list={p.products} labels={labels} />
              </div>
            ) : null}
          </div>
        </div>
        {rest.length ? (
          <ul className="rf-more">
            {rest.map((x) => (
              <li key={x.id} className="rf-card">
                <a className="uk-media" href={x.url} tabIndex={-1} aria-hidden="true">{x.image ? <Image image={x.image} alt="" width={240} height={240} sizes="120px" /> : <Icon name="leaf" size={28} />}</a>
                <div>
                  {x.published_at ? <p><DateText iso={x.published_at} locale={p.site?.locale} /></p> : null}
                  {level === 2 ? <h2 className="rf-card-title"><a href={x.url}>{x.title}</a></h2> : <h3 className="rf-card-title"><a href={x.url}>{x.title}</a></h3>}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
