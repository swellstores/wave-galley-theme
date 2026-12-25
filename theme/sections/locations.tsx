import { useId } from 'react';
import type { ImageData, SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, Image, safeUrl, sectionColours, telHref } from 'ui-kit';

// The shops: each with its photo, address, opening hours, phone, a note (where to collect, parking) and a directions
// link, and "Pickup here" where orders can be collected. Swell keeps pickup locations' names and addresses but no hours
// or phone, and the storefront can't read them yet, so each shop is entered here (one line per address line, one line
// per opening time: "Mon–Fri | 7am – 4pm"). With no shop entered it shows the store's own contact details from Swell
// (phone and email), else nothing: never a made-up address. The directions link is a maps search for the address
// unless a link is set. anchor: the id header and hero links use ("/#visit").
export const schema = {
  label: 'Shops and opening hours',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Visit us' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Come by the shop' },
    { id: 'text', type: 'textarea', label: 'Text' },
    {
      id: 'shops', type: 'list', label: 'Shops', max: 6,
      item: [
        { id: 'name', type: 'text', label: 'Name' },
        { id: 'image', type: 'image', label: 'Photo' },
        { id: 'address', type: 'textarea', label: 'Address', help: 'Put each line of the address on its own line.' },
        { id: 'hours', type: 'textarea', label: 'Opening hours', help: 'Put each entry on its own line. For example, Mon–Fri | 7am – 4pm.' },
        { id: 'phone', type: 'text', label: 'Phone' },
        { id: 'note', type: 'text', label: 'Note', help: 'For example, where to collect orders.' },
        { id: 'pickup', type: 'select', label: 'Orders can be picked up here', options: ['yes', 'no'], default: 'yes' },
        { id: 'map_href', type: 'url', label: 'Directions link', help: 'Leave empty to use a maps search for the address.' },
      ],
      default: [],
    },
    { id: 'directions', type: 'select', label: 'Directions links', options: ['show', 'hide'], default: 'show' },
    { id: 'columns', type: 'select', label: 'Shops per row on wide screens', options: ['3', '2', '1'], default: '3' },
    { id: 'contact', type: 'select', label: 'With no shops: the store\'s phone and email', options: ['show', 'hide'], default: 'show' },
    { id: 'anchor', type: 'text', label: 'Anchor name', help: 'Links to #name land here.', default: 'visit' },
    { id: 'tone', type: 'select', label: 'Background', options: ['oat', 'page', 'paper'], default: 'oat' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .loc-head { max-width: 40em; margin-bottom: var(--uk-space-6); }
& .loc-intro { margin: 0; color: var(--uk-color-text-muted); }
& .loc-grid { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: var(--uk-space-5); margin: 0; padding: 0; list-style: none; }
& .loc { display: grid; grid-template-rows: auto 1fr; overflow: hidden; border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .loc-photo { aspect-ratio: 16 / 9; border-radius: 0; }
& .loc-art { position: relative; display: grid; place-items: center; aspect-ratio: 5 / 2; overflow: hidden; background: var(--uk-color-accent-soft); color: var(--uk-color-accent); }
& .loc-art svg.art { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .16; }
& .loc-pin { position: relative; display: grid; place-items: center; width: 56px; height: 56px; border-radius: var(--uk-radius-pill); background: var(--uk-color-surface); box-shadow: 0 6px 18px color-mix(in srgb, var(--uk-color-ink) 14%, transparent); }
& .loc-body { display: grid; align-content: start; gap: var(--uk-space-3); padding: var(--uk-space-5); }
& .loc-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
& .loc-name { margin: 0; font-family: var(--uk-font-heading); font-size: var(--uk-heading-sm); font-weight: 600; line-height: 1.2; color: var(--uk-color-heading); }
& .loc-badge { display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-highlight) 13%, var(--uk-color-surface)); color: var(--uk-color-highlight); font-size: 12px; font-weight: 800; }
& .loc-address { margin: 0; font-style: normal; color: var(--uk-color-ink); }
& .loc-hours { display: grid; gap: 4px; margin: 0; padding: var(--uk-space-3) 0; border-top: 1px dashed var(--uk-color-line-strong); border-bottom: 1px dashed var(--uk-color-line-strong); font-size: var(--uk-text-sm); }
& .loc-hours div { display: flex; justify-content: space-between; gap: 12px; }
& .loc-hours dt { color: var(--uk-color-text-muted); }
& .loc-hours dd { margin: 0; font-weight: 700; text-align: end; font-variant-numeric: tabular-nums; }
& .loc-hours .is-line { justify-content: flex-start; }
& .loc-hours .is-line dd { font-weight: 400; text-align: start; color: var(--uk-color-text-muted); }
& .loc-note { margin: 0; font-size: var(--uk-text-sm); color: var(--uk-color-text-muted); }
& .loc-links { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 4px; }
& .loc-links a { display: inline-flex; align-items: center; gap: 6px; font-size: var(--uk-text-sm); font-weight: 700; color: var(--uk-color-accent-text, var(--uk-color-accent)); text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
@media (hover: hover) { & .loc-links a:hover { text-decoration-color: transparent; } }
& .loc-grid.is-wide { grid-template-columns: minmax(0, 1fr); }
& .loc-grid.is-wide .loc { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); grid-template-rows: none; }
& .loc-grid.is-wide .loc-photo, & .loc-grid.is-wide .loc-art { aspect-ratio: auto; height: 100%; min-height: 260px; }
& .loc-grid .loc.loc--contact { grid-template-columns: auto minmax(0, 1fr); align-items: center; padding-inline-start: var(--uk-space-5); }
& .loc--contact .loc-pin { background: var(--uk-color-accent-soft); color: var(--uk-color-accent); box-shadow: none; }
@media (max-width: 900px) { & .loc-grid { grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); } }
@media (max-width: 700px) {
  & .loc-grid.is-wide .loc:not(.loc--contact) { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr; }
  & .loc-grid.is-wide .loc-photo { aspect-ratio: 16 / 9; height: auto; min-height: 0; }
  & .loc-grid.is-wide .loc-art { aspect-ratio: 5 / 2; height: auto; min-height: 0; }
}
`;

type Shop = { name?: string; image?: ImageData | null; address?: string; hours?: string; phone?: string; note?: string; pickup?: string; map_href?: string };
type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; text?: string; shops?: Shop[]; directions?: string; columns?: string; contact?: string;
  anchor?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};
const lines = (v: string | undefined) => (typeof v === 'string' ? v.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).slice(0, 12) : []);

// The food pattern behind a shop without a photo (decorative).
function Pattern({ id }: { id: string }) {
  return (
    <svg className="art" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="88" height="88" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <ellipse cx="20" cy="22" rx="7" ry="10" transform="rotate(28 20 22)" />
            <path d="M16 14c5 4 2 13 8 17" />
            <path d="M52 62c0-9 6-14 16-14 0 10-7 15-15 15M52 62l9-9" />
          </g>
          <circle cx="66" cy="18" r="1.8" fill="currentColor" />
          <circle cx="26" cy="68" r="1.4" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export default function Locations(p: Props) {
  const { t } = p;
  const uid = `loc${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const shops = (Array.isArray(p.shops) ? p.shops : []).filter((s) => s && (s.name || s.address));
  const store = p.site?.store && !p.site.store.missing ? p.site.store : null;
  const phone = store?.support_phone?.trim() || '';
  const email = store?.support_email?.trim() || '';
  const fallback = !shops.length && p.contact !== 'hide' && (phone || email) ? { name: store?.name ?? '', phone, email, tel: telHref(phone), mail: email ? safeUrl(`mailto:${email}`) : undefined } : null;
  if (!shops.length && !fallback) return null;
  const anchor = (p.anchor ?? '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  const tone = p.tone === 'page' ? undefined : p.tone === 'paper' ? 'var(--uk-color-surface)' : 'var(--uk-color-muted-bg)';
  const cols = Math.min(Math.max(Number(p.columns) || 3, 1), 3, Math.max(shops.length, 1));
  const head = p.eyebrow || p.heading || p.text;
  return (
    <section id={anchor || undefined} style={{ padding: 'var(--uk-section-md) 0', background: tone, ...sectionColours(p), '--uk-color-highlight': p.background_colour ? 'var(--uk-color-ink)' : undefined }}>
      <Container>
        {head ? (
          <div className="loc-head">
            {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
            {p.heading ? <Heading>{p.heading}</Heading> : null}
            {p.text ? <p className="loc-intro">{p.text}</p> : null}
          </div>
        ) : null}
        <ul className={cols === 1 || fallback ? 'loc-grid is-wide' : 'loc-grid'} style={{ '--cols': String(fallback ? 1 : cols) } as Record<string, string>}>
          {shops.map((s, i) => {
            const address = lines(s.address);
            const hours = lines(s.hours).map((l) => {
              const at = l.indexOf('|');
              return at > 0 ? { days: l.slice(0, at).trim(), time: l.slice(at + 1).trim() } : { days: '', time: l };
            });
            const link = { tel: telHref(s.phone), map: s.map_href || (address.length ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(', '))}` : '') };
            return (
              <li key={i} className="loc">
                {s.image ? (
                  <div className="uk-media loc-photo"><Image image={s.image} sizes="(max-width: 900px) 100vw, 400px" /></div>
                ) : (
                  <div className="loc-art" aria-hidden="true"><Pattern id={`${uid}-${i}`} /><span className="loc-pin"><Icon name="pin" size={26} /></span></div>
                )}
                <div className="loc-body">
                  <div className="loc-top">
                    {s.name ? <h3 className="loc-name">{s.name}</h3> : <span />}
                    {s.pickup !== 'no' && t('visit.pickup_here') ? <span className="loc-badge"><Icon name="check" size={14} />{t('visit.pickup_here')}</span> : null}
                  </div>
                  {address.length ? (
                    <address className="loc-address">
                      {address.map((l, j) => <span key={j} style={{ display: 'block' }}><bdi>{l}</bdi></span>)}
                    </address>
                  ) : null}
                  {hours.length ? (
                    <dl className="loc-hours" aria-label={t('contact.hours') || undefined}>
                      {hours.map((h, j) => (h.days ? (
                        <div key={j}><dt>{h.days}</dt><dd>{h.time}</dd></div>
                      ) : (
                        <div key={j} className="is-line"><dd>{h.time}</dd></div>
                      )))}
                    </dl>
                  ) : null}
                  {s.note ? <p className="loc-note">{s.note}</p> : null}
                  {(link.tel && s.phone) || (link.map && p.directions !== 'hide' && t('visit.directions')) ? (
                    <div className="loc-links">
                      {link.tel && s.phone ? <a href={link.tel}><Icon name="phone" size={16} /><bdi>{s.phone}</bdi></a> : null}
                      {link.map && p.directions !== 'hide' && t('visit.directions') ? (
                        <a href={link.map} target="_blank" rel="noopener">
                          <Icon name="compass" size={16} />{t('visit.directions')}
                          {s.name ? <span className="uk-visually-hidden">{`: ${s.name}`}</span> : null}
                          {t('visit.new_tab') ? <span className="uk-visually-hidden">{` (${t('visit.new_tab')})`}</span> : null}
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
          {fallback ? (
            <li className="loc loc--contact">
              <span className="loc-pin" aria-hidden="true"><Icon name="chat" size={26} /></span>
              <div className="loc-body">
                {t('visit.questions') ? <h3 className="loc-name">{t('visit.questions')}</h3> : null}
                {fallback.name ? <p className="loc-note">{fallback.name}</p> : null}
                <div className="loc-links">
                  {fallback.phone && fallback.tel ? <a href={fallback.tel}><Icon name="phone" size={16} /><bdi>{fallback.phone}</bdi></a> : null}
                  {fallback.email && fallback.mail ? <a href={fallback.mail}><Icon name="mail" size={16} />{fallback.email}</a> : null}
                </div>
              </div>
            </li>
          ) : null}
        </ul>
      </Container>
    </section>
  );
}
