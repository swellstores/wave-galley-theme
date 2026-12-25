import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, sectionColours, safeUrl } from 'ui-kit';

// A slim row under the header with how shoppers can get their order: the merchant's own short prompts ("Order ahead
// for pickup", "Subscribe and save"), each with an icon and an optional link, and, from the store's own data, where it
// ships (its shipping countries in Swell). One row on wide screens; a row that swipes sideways on a phone. Nothing
// without an item.
const ICONS = ['pin', 'truck', 'sparkle', 'clock', 'gift', 'box', 'leaf', 'heart', 'phone', 'check'] as const;
export const schema = {
  label: 'Pickup and delivery bar',
  fields: [
    {
      id: 'items', type: 'list', label: 'Prompts', help: 'These are your own.', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['pin', 'truck', 'sparkle', 'clock', 'gift', 'box', 'leaf', 'heart', 'phone', 'check'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
        { id: 'href', type: 'url', label: 'Link' },
      ],
      default: [
        { icon: 'pin', text: 'Order ahead, pick up in store', href: '/#visit' },
        { icon: 'sparkle', text: 'Subscribe and save', href: '/#subscribe' },
      ],
    },
    { id: 'shipping', type: 'select', label: 'Where the store ships', help: 'Comes from Swell.', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Background', options: ['oat', 'page', 'green'], default: 'oat' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .bar { padding: 0; border-bottom: 1px solid var(--uk-color-line); }
& .bar.is-oat { background: var(--uk-color-muted-bg); }
& .bar.is-green { background: var(--uk-color-highlight); border-bottom-color: transparent; --uk-color-ink: var(--uk-color-bg); --uk-color-accent-text: var(--uk-color-bg); color: var(--uk-color-bg); }
& .bar.is-green :focus-visible { outline-color: var(--uk-color-bg); }
& .bar-list { display: flex; justify-content: center; gap: 4px 36px; margin: 0; padding: 0; list-style: none; }
& .bar-list li { flex: none; }
& .bar-item { display: inline-flex; align-items: center; gap: 8px; min-height: 42px; color: var(--uk-color-ink); font-size: var(--uk-text-sm); font-weight: 700; text-decoration: none; white-space: nowrap; }
& .bar-item .uk-icon { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& a.bar-item { text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 4px; text-decoration-thickness: 1.5px; }
@media (hover: hover) { & a.bar-item:hover { text-decoration-color: currentColor; } }
@media (prefers-reduced-motion: no-preference) { & a.bar-item { transition: text-decoration-color .2s ease; } }
@media (max-width: 900px) {
  & .bar .uk-container { padding: 0; }
  & .bar-list { justify-content: flex-start; gap: 24px; padding: 0 var(--uk-gutter); overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; mask-image: linear-gradient(calc(90deg * var(--uk-dir, 1)), transparent 0, currentColor 16px, currentColor calc(100% - 24px), transparent 100%); }
  & .bar-list li { scroll-snap-align: start; }
  & .bar-item { min-height: 40px; font-size: var(--uk-text-xs); }
}
`;

type Item = { icon?: string; text?: string; href?: string };
type Props = { t: Translate; site?: SiteInfo; items?: Item[]; shipping?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string };
type IconName = (typeof ICONS)[number];
const isIcon = (v: unknown): v is IconName => typeof v === 'string' && (ICONS as readonly string[]).includes(v);

function region(code: string, locale: string | undefined): string {
  try {
    return new Intl.DisplayNames([locale || 'en-US'], { type: 'region' }).of(code) ?? code;
  } catch {
    return code;
  }
}

// a dark color of the merchant's own can't be read on a dark band: with one the section stands on the page's color, as before
const dim = (c?: string) => !!c && [1, 3, 5].reduce((n, i) => n + parseInt(c.slice(i, i + 2), 16) * (i === 1 ? 0.299 : i === 3 ? 0.587 : 0.114), 0) < 150;

export default function ServiceBar({ t, site, items, shipping, tone, ...colours }: Props) {
  const own = (Array.isArray(items) ? items : []).filter((x) => x && x.text).map((x) => ({ icon: isIcon(x.icon) ? x.icon : 'check' as IconName, text: x.text as string, href: safeUrl(x.href) }));
  const store = site?.store && !site.store.missing ? site.store : null;
  const countries = store && Array.isArray(store.countries) ? store.countries.filter((c) => typeof c === 'string' && c) : [];
  const ships = shipping !== 'hide' && countries.length
    ? (countries.length === 1 ? t('visit.ships_within', { country: region(countries[0], site?.locale) }) : t('visit.ships_to', { count: countries.length }))
    : '';
  const list = [...own, ...(ships ? [{ icon: 'truck' as IconName, text: ships, href: undefined }] : [])];
  if (!list.length) return null;
  const style = sectionColours(colours);
  const look = style?.background || dim(style?.color) || dim(style?.['--uk-color-accent']) ? 'page' : tone === 'page' ? 'page' : tone === 'green' ? 'green' : 'oat';
  return (
    <div className={`bar is-${look}`} style={{ ...sectionColours(colours), '--uk-color-accent-text': look === 'green' ? style?.['--uk-color-accent'] ?? style?.color : undefined }}>
      <Container>
        <ul className="bar-list" aria-label={t('visit.bar_label') || undefined}>
          {list.map((x, i) => (
            <li key={i}>
              {x.href ? (
                <a className="bar-item" href={x.href}><Icon name={x.icon} size={18} />{x.text}</a>
              ) : (
                <span className="bar-item"><Icon name={x.icon} size={18} />{x.text}</span>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
