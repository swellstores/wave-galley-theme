import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Eyebrow, Heading, Icon, sectionColours, safeUrl } from 'ui-kit';

// How to get an order: pickup, local delivery and shipping side by side, each with a line and a note (ready times,
// fees, areas) in the merchant's words, and the store's order cutoff line ("Order by 2pm for next-day pickup": the theme
// setting order_cutoff, which the product page shows too). Where the store
// ships comes from Swell (its shipping countries), so that card is always true; the pickup and delivery cards show only
// with their words. Choosing pickup or delivery happens at Swell's checkout, from the store's shipping services.
export const schema = {
  label: 'Pickup, delivery and shipping',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'How to get your order' },
    { id: 'text', type: 'textarea', label: 'Text' },
    { id: 'pickup_title', type: 'text', label: 'Pickup: title', default: 'Pick up' },
    { id: 'pickup_text', type: 'textarea', label: 'Pickup: text', help: 'Leave empty to hide the card.', default: 'Order online and collect it from our shop. Choose pickup at checkout.' },
    { id: 'pickup_note', type: 'text', label: 'Pickup: note', help: 'For example, ready in about 2 hours.' },
    { id: 'delivery_title', type: 'text', label: 'Local delivery: title', default: 'Local delivery' },
    { id: 'delivery_text', type: 'textarea', label: 'Local delivery: text', help: 'Leave empty to hide the card.' },
    { id: 'delivery_note', type: 'text', label: 'Local delivery: note', help: 'For example, free over $40.' },
    { id: 'shipping', type: 'select', label: 'Shipping card', help: 'Shows where the store ships, from Swell.', options: ['show', 'hide'], default: 'show' },
    { id: 'shipping_title', type: 'text', label: 'Shipping: title', default: 'Shipping' },
    { id: 'shipping_note', type: 'text', label: 'Shipping: note', help: 'For example, ships Mondays and Wednesdays.' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'oat', 'paper'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .pd { padding: var(--uk-section-sm) 0; }
& .pd.is-oat { background: var(--uk-color-muted-bg); }
& .pd.is-paper { background: var(--uk-color-surface); }
& .pd-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: var(--uk-space-6); }
& .pd-head > div { min-width: 0; overflow-wrap: anywhere; }
& .pd-intro { max-width: 40em; margin: 0; color: var(--uk-color-text-muted); }
& .pd-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: var(--uk-space-5); margin: 0; padding: 0; list-style: none; }
& .pd-card { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; overflow-wrap: anywhere; gap: var(--uk-space-3); padding: var(--uk-space-5); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); }
& .pd.is-paper .pd-card { background: var(--uk-color-bg); }
& .pd-icon { display: grid; place-items: center; width: 52px; height: 52px; border-radius: var(--uk-radius-pill); background: var(--uk-color-accent-soft); color: var(--uk-color-accent); }
& .pd-card:nth-child(2) .pd-icon { background: color-mix(in srgb, var(--uk-color-highlight) 13%, var(--uk-color-surface)); color: var(--uk-color-highlight); }
& .pd-card h3 { margin: 0; font-family: var(--uk-font-heading); font-size: var(--uk-heading-sm); font-weight: 600; color: var(--uk-color-heading); }
& .pd-card p { margin: 0; color: var(--uk-color-text-muted); white-space: pre-line; }
& .pd-note { display: inline-flex; align-items: center; gap: 6px; width: fit-content; padding: 6px 12px; border-radius: var(--uk-radius-md); background: var(--uk-color-muted-bg); font-size: var(--uk-text-sm); font-weight: 700; color: var(--uk-color-ink); }
& .pd-cutoff { display: flex; align-items: center; gap: 10px; margin: var(--uk-space-5) 0 0; padding: var(--uk-space-3) var(--uk-space-4); border-radius: var(--uk-radius-md); background: var(--uk-color-accent-soft); color: var(--uk-color-accent-strong); font-weight: 700; }
`;

type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; text?: string; pickup_title?: string; pickup_text?: string; pickup_note?: string;
  delivery_title?: string; delivery_text?: string; delivery_note?: string; shipping?: string; shipping_title?: string; shipping_note?: string;
  link_label?: string; link_href?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

function region(code: string, locale: string | undefined): string {
  try {
    return new Intl.DisplayNames([locale || 'en-US'], { type: 'region' }).of(code) ?? code;
  } catch {
    return code;
  }
}

export default function PickupDelivery(p: Props) {
  const { t } = p;
  const store = p.site?.store && !p.site.store.missing ? p.site.store : null;
  const countries = store && Array.isArray(store.countries) ? store.countries.filter((c) => typeof c === 'string' && c) : [];
  const ships = p.shipping !== 'hide' && countries.length
    ? (countries.length === 1 ? t('visit.ships_within', { country: region(countries[0], p.site?.locale) }) : t('visit.ships_to', { count: countries.length }))
    : '';
  const cards = [
    p.pickup_text ? { key: 'pickup', icon: 'pin' as const, title: p.pickup_title ?? '', text: p.pickup_text, note: p.pickup_note } : null,
    p.delivery_text ? { key: 'delivery', icon: 'truck' as const, title: p.delivery_title ?? '', text: p.delivery_text, note: p.delivery_note } : null,
    ships ? { key: 'shipping', icon: 'box' as const, title: p.shipping_title ?? '', text: ships, note: p.shipping_note } : null,
  ].filter((c): c is { key: string; icon: 'pin' | 'truck' | 'box'; title: string; text: string; note: string | undefined } => !!c);
  if (!cards.length) return null;
  const colours = sectionColours(p);
  const tone = colours?.background ? 'page' : p.tone === 'oat' || p.tone === 'paper' ? p.tone : 'page';
  const link = { href: safeUrl(p.link_href) };
  const head = p.eyebrow || p.heading || p.text || (p.link_label && link.href);
  // the theme's setting, as the merchant wrote it; a value of the wrong kind, or none, is no line
  const cutoff = typeof p.site?.theme_settings?.order_cutoff === 'string' ? p.site.theme_settings.order_cutoff.trim() : '';
  return (
    <section className={`pd is-${tone}`} style={{ ...sectionColours(p), '--uk-color-highlight': p.background_colour ? 'var(--uk-color-ink)' : undefined }}>
      <Container>
        {head ? (
          <div className="pd-head">
            <div>
              {p.eyebrow ? <Eyebrow>{p.eyebrow}</Eyebrow> : null}
              {p.heading ? <Heading>{p.heading}</Heading> : null}
              {p.text ? <p className="pd-intro">{p.text}</p> : null}
            </div>
            {p.link_label && link.href ? <a className="uk-link" href={link.href}>{p.link_label}</a> : null}
          </div>
        ) : null}
        <ul className="pd-cards">
          {cards.map((c) => (
            <li key={c.key} className="pd-card">
              <span className="pd-icon" aria-hidden="true"><Icon name={c.icon} size={24} /></span>
              {c.title ? <h3>{c.title}</h3> : null}
              <p>{c.text}</p>
              {c.note ? <span className="pd-note"><Icon name="clock" size={16} />{c.note}</span> : null}
            </li>
          ))}
        </ul>
        {cutoff ? <p className="pd-cutoff"><Icon name="clock" size={20} />{cutoff}</p> : null}
      </Container>
    </section>
  );
}
