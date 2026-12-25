import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Container, Heading, sectionColours } from 'ui-kit';

// The product's own facts, from its attributes in Swell: its flavor notes as chips, attributes the merchant lists as
// scales (each with its steps in order, e.g. Roast: Light, Medium, Dark; the product's value fills the scale to its
// step, read out as "Roast: Medium, 2 of 3"), and every other visible attribute as a fact (origin, producer, process,
// altitude, variety). Attributes shown elsewhere on the page (diet tags, ingredients, allergens) are left out. Nothing
// when the product has none of these. The flavor notes' and diet tags' attribute names are the theme's own settings
// (site.theme_settings: notes_attribute, diet_attribute).
export const schema = {
  label: 'Tasting notes and facts',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'The details' },
    {
      id: 'scales', type: 'list', label: 'Scales', max: 4,
      item: [
        { id: 'attribute', type: 'text', label: 'Product attribute' },
        { id: 'steps', type: 'text', label: 'Its values in order, separated by commas' },
        { id: 'low', type: 'text', label: 'Low end label' },
        { id: 'high', type: 'text', label: 'High end label' },
      ],
      default: [
        { attribute: 'Roast', steps: 'Light, Medium-light, Medium, Medium-dark, Dark', low: 'Light', high: 'Dark' },
        { attribute: 'Acidity', steps: 'Low, Medium, High', low: 'Mellow', high: 'Bright' },
      ],
    },
    { id: 'facts', type: 'select', label: 'Other attributes as facts', options: ['all', 'listed', 'none'], default: 'all' },
    { id: 'fact_names', type: 'text', label: 'Facts to show when listed', help: 'Write the names separated by commas.' },
    { id: 'exclude', type: 'text', label: 'Attributes never shown here', help: 'Write the names separated by commas.', default: 'Dietary, Ingredients, Allergens' },
    { id: 'tone', type: 'select', label: 'Background', options: ['oat', 'page', 'paper'], default: 'oat' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

export const styles = `
& .tn-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: var(--uk-space-7) var(--uk-space-8); align-items: start; margin-top: var(--uk-space-5); }
& .tn-label { margin: 0 0 var(--uk-space-3); font-size: 12.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--uk-color-text-muted); }
& .tn-notes { display: flex; flex-wrap: wrap; gap: 10px; margin: 0; padding: 0; list-style: none; }
& .tn-note { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; padding-inline-start: 8px; border-radius: var(--uk-radius-pill); background: var(--uk-color-surface); box-shadow: inset 0 0 0 1px var(--uk-color-line); font-family: var(--uk-font-heading); font-size: 18px; font-weight: 600; color: var(--uk-color-heading); }
& .tn-dot { width: 28px; height: 28px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, var(--uk-color-accent-soft) 0 30%, var(--uk-color-accent) 31% 100%); }
& .tn-note:nth-child(3n+2) .tn-dot { background: radial-gradient(circle at 35% 35%, var(--uk-color-surface) 0 30%, var(--uk-color-highlight) 31% 100%); }
& .tn-note:nth-child(3n) .tn-dot { background: radial-gradient(circle at 35% 35%, var(--uk-color-surface) 0 30%, var(--uk-color-sale) 31% 100%); }
& .tn-scales { display: grid; gap: var(--uk-space-5); margin: var(--uk-space-6) 0 0; padding: 0; list-style: none; }
& .tn-scale-head { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 8px; font-size: var(--uk-text-sm); }
& .tn-scale-head strong { color: var(--uk-color-heading); }
& .tn-scale-head span { color: var(--uk-color-text-muted); }
& .tn-bar { display: grid; grid-template-columns: repeat(var(--steps, 5), minmax(0, 1fr)); gap: 6px; }
& .tn-step { height: 10px; border-radius: var(--uk-radius-pill); background: var(--uk-color-line); }
& .tn-step.is-on { background: var(--uk-color-accent); }
& .tn-ends { display: flex; justify-content: space-between; margin-top: 6px; font-size: var(--uk-text-xs); color: var(--uk-color-text-muted); }
& .tn-facts { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr)); gap: 0 var(--uk-space-5); margin: 0; }
& .tn-fact { padding: var(--uk-space-4) 0; border-top: 1px solid var(--uk-color-line-strong); }
& .tn-fact dt { font-size: var(--uk-text-xs); font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--uk-color-text-muted); }
& .tn-fact dd { margin: 6px 0 0; font-family: var(--uk-font-heading); font-size: 20px; font-weight: 600; line-height: 1.25; color: var(--uk-color-heading); }
@media (max-width: 900px) { & .tn-grid { grid-template-columns: minmax(0, 1fr); gap: var(--uk-space-6); } }
`;

type Scale = { attribute?: string; steps?: string; low?: string; high?: string };
type Props = {
  t: Translate; site?: SiteInfo; product?: ProductData | null; heading?: string; scales?: Scale[]; facts?: string; fact_names?: string; exclude?: string;
  tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};
const norm = (s: string | undefined) => (s ?? '').trim().toLowerCase();
const names = (s: string | undefined) => (s ?? '').split(',').map(norm).filter(Boolean);
const split = (values: string[]) => values.flatMap((v) => v.split(/\s*[,;·]\s*/)).map((v) => v.trim()).filter(Boolean);

export default function TastingNotes(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return null;
  const attrs = (Array.isArray(item.attributes) ? item.attributes : []).filter((a) => a && typeof a.name === 'string' && Array.isArray(a.values) && a.values.some((v) => typeof v === 'string' && v.trim()));
  const find = (name: string | undefined) => attrs.find((a) => norm(a.name) === norm(name));
  // the theme's settings (every one, defaults filled in); a value of the wrong kind, or none, is the default
  const ts = p.site?.theme_settings ?? {};
  const notesName = typeof ts.notes_attribute === 'string' ? ts.notes_attribute : 'Tasting notes';
  const dietName = typeof ts.diet_attribute === 'string' ? ts.diet_attribute : 'Dietary';
  const notesAttr = norm(notesName) ? find(notesName) : undefined;
  const notes = notesAttr ? split(notesAttr.values).slice(0, 8) : [];
  const scales = (Array.isArray(p.scales) ? p.scales : []).flatMap((s) => {
    const a = s && norm(s.attribute) ? find(s.attribute) : undefined;
    const steps = (s?.steps ?? '').split(',').map((x) => x.trim()).filter(Boolean).slice(0, 7);
    if (!a || steps.length < 2) return [];
    const value = a.values.find((v) => typeof v === 'string' && v.trim())!.trim();
    const n = Number(value);
    const at = steps.findIndex((x) => norm(x) === norm(value));
    const index = at >= 0 ? at : Number.isInteger(n) && n >= 1 && n <= steps.length ? n - 1 : -1;
    return index >= 0 ? [{ name: a.name, value: steps.at(index) ?? '', index, steps, low: s.low || steps.at(0) || '', high: s.high || steps.at(-1) || '' }] : [];
  });
  const used = new Set([norm(notesAttr?.name), norm(dietName), ...scales.map((s) => norm(s.name)), ...names(p.exclude)]);
  const listed = names(p.fact_names);
  const facts = p.facts === 'none' ? [] : attrs.filter((a) => !used.has(norm(a.name)) && (p.facts !== 'listed' || listed.includes(norm(a.name)))).slice(0, 12);
  if (!notes.length && !scales.length && !facts.length) return null;
  const tone = p.tone === 'page' ? undefined : p.tone === 'paper' ? 'var(--uk-color-surface)' : 'var(--uk-color-muted-bg)';
  const left = notes.length || scales.length;
  return (
    <section style={{ padding: 'var(--uk-section-sm) 0', background: tone, ...sectionColours(p), '--uk-color-highlight': p.background_colour ? 'var(--uk-color-ink)' : undefined }}>
      <Container>
        {p.heading ? <Heading level={2} size="lg">{p.heading}</Heading> : null}
        <div className="tn-grid" style={{ gridTemplateColumns: left && facts.length ? undefined : 'minmax(0, 1fr)' }}>
          {left ? (
            <div>
              {notes.length ? (
                <>
                  {notesAttr ? <p className="tn-label">{notesAttr.name}</p> : null}
                  <ul className="tn-notes">
                    {notes.map((n) => <li key={n} className="tn-note"><span className="tn-dot" aria-hidden="true" />{n}</li>)}
                  </ul>
                </>
              ) : null}
              {scales.length ? (
                <ul className="tn-scales">
                  {scales.map((s) => (
                    <li key={s.name}>
                      <div className="tn-scale-head">
                        <strong>{s.name}</strong>
                        <span>{s.value}</span>
                      </div>
                      <div className="tn-bar" aria-hidden="true" style={{ '--steps': String(s.steps.length) } as Record<string, string>}>
                        {s.steps.map((x, i) => <span key={x} className={i <= s.index ? 'tn-step is-on' : 'tn-step'} />)}
                      </div>
                      <div className="tn-ends" aria-hidden="true"><span>{s.low}</span><span>{s.high}</span></div>
                      {t('tasting.step') ? <span className="uk-visually-hidden">{t('tasting.step', { step: s.index + 1, steps: s.steps.length })}</span> : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
          {facts.length ? (
            <dl className="tn-facts">
              {facts.map((a) => (
                <div key={a.id} className="tn-fact">
                  <dt>{a.name}</dt>
                  <dd><bdi>{a.values.filter((v) => typeof v === 'string' && v.trim()).join(', ')}</bdi></dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
