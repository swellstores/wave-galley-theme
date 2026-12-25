import { useId } from 'react';
import type { ImageData, SiteInfo } from 'ui-kit';
import { Container, Eyebrow, Icon, Image, sectionColours, safeUrl } from 'ui-kit';

// The home page's welcome: a warm headline, a line of text, two links (the menu and the shop), up to three short facts
// with icons (the merchant's own: "Order by 2pm for tomorrow", "Free local delivery over $40") and an optional round
// stamp. Split: the words beside a large rounded photo; overlay: the words over a full-width photo behind a soft scrim.
// Without a photo it draws a plate on the theme's pattern, in the store's colors, so a new store looks finished. The
// heading is the page's h1 on the home page, an h2 elsewhere.
const ICONS = ['clock', 'pin', 'truck', 'leaf', 'heart', 'gift', 'sparkle', 'check'] as const;
export const schema = {
  label: 'Welcome hero',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Discover our menu' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Browse the menu and order online.' },
    { id: 'image', type: 'image', label: 'Photo' },
    { id: 'primary_label', type: 'text', label: 'First link label', default: 'Browse the menu' },
    { id: 'primary_href', type: 'url', label: 'First link', default: '/products' },
    { id: 'secondary_label', type: 'text', label: 'Second link label', default: 'Visit us' },
    { id: 'secondary_href', type: 'url', label: 'Second link', default: '/#visit' },
    {
      id: 'points', type: 'list', label: 'Short facts', help: 'These are your own.', max: 3,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['clock', 'pin', 'truck', 'leaf', 'heart', 'gift', 'sparkle', 'check'], default: 'check' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    { id: 'stamp', type: 'text', label: 'Round stamp', help: 'A few words. For example, Baked daily.' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['split', 'overlay'], default: 'split' },
    { id: 'tone', type: 'select', label: 'Background', help: 'For the split layout.', options: ['oat', 'page', 'paper'], default: 'oat' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .hero { position: relative; overflow: hidden; padding: var(--uk-section-md) 0; }
& .hero.is-oat { background: var(--uk-color-muted-bg); }
& .hero.is-paper { background: var(--uk-color-surface); }
& .hero-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--uk-space-8); align-items: center; }
& .hero-title { margin: 0 0 var(--uk-space-4); font-family: var(--uk-font-heading); font-size: var(--uk-heading-display); font-weight: var(--uk-font-heading-weight, 600); line-height: 1.02; letter-spacing: -.02em; color: var(--uk-color-heading); text-wrap: balance; overflow-wrap: break-word; }
& .hero-text { max-width: 30em; margin: 0; font-size: var(--uk-text-lg); line-height: 1.55; color: var(--uk-color-text-muted); }
& .hero-links { display: flex; flex-wrap: wrap; gap: 12px; margin-top: var(--uk-space-6); }
& .hero-points { display: flex; flex-wrap: wrap; gap: 10px; margin: var(--uk-space-6) 0 0; padding: 0; list-style: none; }
& .hero-points li { display: inline-flex; align-items: center; gap: 8px; min-width: 0; min-height: 36px; padding: 5px 14px; overflow-wrap: anywhere; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-surface) 78%, transparent); box-shadow: inset 0 0 0 1px var(--uk-color-line); font-size: var(--uk-text-sm); font-weight: 700; color: var(--uk-color-ink); }
& .hero-points .uk-icon { color: var(--uk-color-accent-text, var(--uk-color-accent)); }
& .hero-visual { position: relative; }
& .hero-photo { aspect-ratio: 4 / 5; border-radius: var(--uk-radius-lg); }
& .hero-art { position: relative; display: grid; place-items: center; aspect-ratio: 4 / 5; overflow: hidden; border-radius: var(--uk-radius-lg); background: var(--uk-color-accent-strong); color: var(--uk-color-on-accent); }
& .hero-art .art { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .14; }
& .plate { position: relative; display: grid; place-items: center; width: 64%; aspect-ratio: 1; border-radius: 50%; background: var(--uk-color-bg); color: var(--uk-color-accent); box-shadow: 0 30px 60px color-mix(in srgb, var(--uk-color-ink) 28%, transparent); }
& .plate::before { content: ""; position: absolute; inset: 9%; border-radius: 50%; box-shadow: inset 0 0 0 2px var(--uk-color-line-strong); }
& .plate svg { width: 46%; height: auto; }
& .stamp { position: absolute; top: -18px; inset-inline-start: -18px; z-index: 1; display: grid; place-items: center; width: 132px; height: 132px; padding: 18px; border-radius: 50%; background: var(--uk-color-highlight); color: var(--uk-color-bg); font-family: var(--uk-font-heading); font-size: 17px; font-weight: 600; line-height: 1.15; text-align: center; overflow-wrap: anywhere; transform: rotate(calc(-10deg * var(--uk-dir, 1))); box-shadow: 0 10px 24px color-mix(in srgb, var(--uk-color-ink) 22%, transparent); }
& .stamp.is-long { padding: 16px; font-size: 13px; }
& .stamp.is-longer { padding: 18px; font-size: 10.5px; }
& .stamp > span { max-width: 100%; max-height: 100%; overflow: hidden; }
& .stamp::after { content: ""; position: absolute; inset: 7px; border-radius: 50%; border: 1.5px dashed color-mix(in srgb, var(--uk-color-bg) 60%, transparent); }
& .hero.is-overlay { display: grid; min-height: min(78vh, 760px); padding: 0; background: var(--uk-color-accent-strong); }
& .hero.is-overlay > .uk-media, & .hero.is-overlay > .hero-art { grid-area: 1 / 1; aspect-ratio: auto; border-radius: 0; }
& .hero.is-overlay .scrim { grid-area: 1 / 1; z-index: 1; background: linear-gradient(calc(90deg * var(--uk-dir, 1)), color-mix(in srgb, var(--uk-color-heading) 72%, transparent) 0%, color-mix(in srgb, var(--uk-color-heading) 30%, transparent) 60%, transparent 100%); }
& .hero.is-overlay .hero-over { grid-area: 1 / 1; z-index: 2; align-self: end; padding: var(--uk-section-lg) 0 var(--uk-section-md); --uk-color-heading: var(--uk-color-bg); --uk-color-text-muted: color-mix(in srgb, var(--uk-color-bg) 88%, transparent); --uk-color-accent-text: var(--uk-color-bg); }
& .hero.is-overlay .hero-over .hero-copy { max-width: 620px; }
& .hero.is-overlay .uk-button--secondary { color: var(--uk-color-bg); }
& .hero.is-overlay .hero-points li { background: color-mix(in srgb, var(--uk-color-heading) 40%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--uk-color-bg) 30%, transparent); color: var(--uk-color-bg); }
& .hero.is-overlay :focus-visible { outline-color: var(--uk-color-bg); }
@media (prefers-reduced-motion: no-preference) {
  & .hero-copy > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
  & .hero-copy > :nth-child(2) { animation-delay: .06s; }
  & .hero-copy > :nth-child(3) { animation-delay: .12s; }
  & .hero-copy > :nth-child(n+4) { animation-delay: .18s; }
  & .stamp { animation: settle .8s cubic-bezier(.2, .7, .2, 1) .25s both; }
}
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
@keyframes settle { from { opacity: 0; transform: rotate(calc(-30deg * var(--uk-dir, 1))) scale(.8); } }
@media (max-width: 900px) {
  & .hero-grid { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-6); }
  & .hero-photo, & .hero-art { aspect-ratio: 4 / 3; }
  & .hero.is-overlay { min-height: 560px; }
  & .stamp { width: 104px; height: 104px; padding: 14px; font-size: 14px; top: -14px; inset-inline: auto 10px; }
  & .stamp.is-long { padding: 13px; font-size: 11.5px; }
  & .stamp.is-longer { padding: 14px; font-size: 9px; }
}
@media (max-width: 560px) {
  & .hero-links .uk-button { flex: 1 1 100%; }
  & .hero.is-overlay .scrim { background: linear-gradient(0deg, color-mix(in srgb, var(--uk-color-heading) 80%, transparent) 0%, color-mix(in srgb, var(--uk-color-heading) 40%, transparent) 70%, transparent 100%); }
}
`;

type Point = { icon?: string; text?: string };
type Props = {
  site?: SiteInfo; eyebrow?: string; heading?: string; text?: string; image?: ImageData | null; primary_label?: string; primary_href?: string;
  secondary_label?: string; secondary_href?: string; points?: Point[]; stamp?: string; layout?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};
type IconName = (typeof ICONS)[number];
const isIcon = (v: unknown): v is IconName => typeof v === 'string' && (ICONS as readonly string[]).includes(v);

// The theme's pattern and a plate with a sprig and a bean on it, in the store's colors (decorative).
function Art({ id }: { id: string }) {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg className="art" focusable="false">
        <defs>
          <pattern id={id} width="104" height="104" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
            <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <ellipse cx="22" cy="24" rx="7.5" ry="11" transform="rotate(28 22 24)" />
              <path d="M18 15c5 4 2 14 8 18" />
              <path d="M62 72c0-10 7-16 19-16 0 12-8 17-18 17M62 72l10-10" />
            </g>
            <circle cx="74" cy="20" r="2" fill="currentColor" />
            <circle cx="30" cy="76" r="1.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      <span className="plate">
        <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 72C22 44 38 26 70 22c0 32-18 48-46 50" />
          <path d="M22 72l26-26M36 58l-2-10M46 48l-3-9M48 54l10 1M58 44l9 1" />
          <ellipse cx="70" cy="70" rx="9" ry="12.5" transform="rotate(30 70 70)" />
          <path d="M65 60c5 4 3 15 9 19" />
        </svg>
      </span>
    </div>
  );
}

export default function WelcomeHero(p: Props) {
  const pid = `hero${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const points = (Array.isArray(p.points) ? p.points : []).filter((x) => x && x.text);
  const overlay = p.layout === 'overlay';
  const colours = sectionColours(p);
  const tone = p.tone === 'page' ? 'page' : p.tone === 'paper' ? 'paper' : 'oat';
  const home = p.site?.page.kind === 'home';
  const links = { primary: safeUrl(p.primary_href) || '/products', secondary: safeUrl(p.secondary_href) };
  const title = p.heading ? (home ? <h1 className="hero-title">{p.heading}</h1> : <h2 className="hero-title">{p.heading}</h2>) : null;
  const copy = (
    <div className="hero-copy">
      {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
      {title}
      {p.text ? <p className="hero-text">{p.text}</p> : null}
      {p.primary_label || p.secondary_label ? (
        <div className="hero-links">
          {p.primary_label ? <a className="uk-button uk-button--primary" href={links.primary}>{p.primary_label}<Icon name="arrow" size={18} /></a> : null}
          {p.secondary_label && links.secondary ? <a className="uk-button uk-button--secondary" href={links.secondary}>{p.secondary_label}</a> : null}
        </div>
      ) : null}
      {points.length ? (
        <ul className="hero-points">
          {points.map((x, i) => <li key={i}><Icon name={isIcon(x.icon) ? x.icon : 'check'} size={18} />{x.text}</li>)}
        </ul>
      ) : null}
    </div>
  );
  if (!p.heading && !p.text && !p.image && !points.length) return null;
  if (overlay) {
    return (
      <section className="hero is-overlay" style={{ ...sectionColours(p), '--uk-color-highlight': p.background_colour ? 'var(--uk-color-ink)' : undefined }}>
        {p.image ? <div className="uk-media"><Image image={p.image} sizes="100vw" priority /></div> : <Art id={pid} />}
        <div className="scrim" aria-hidden="true" />
        <div className="hero-over"><Container>{copy}</Container></div>
      </section>
    );
  }
  return (
    <section className={`hero is-${tone}`} style={{ ...sectionColours(p), '--uk-color-highlight': p.background_colour ? 'var(--uk-color-ink)' : undefined }}>
      <Container>
        <div className="hero-grid">
          {copy}
          <div className="hero-visual">
            {p.stamp ? <p className={p.stamp.length > 50 ? 'stamp is-longer' : p.stamp.length > 30 ? 'stamp is-long' : 'stamp'}><span>{p.stamp}</span></p> : null}
            {p.image ? <div className="uk-media hero-photo"><Image image={p.image} sizes="(max-width: 900px) 100vw, 560px" priority /></div> : <Art id={pid} />}
          </div>
        </div>
      </Container>
    </section>
  );
}
