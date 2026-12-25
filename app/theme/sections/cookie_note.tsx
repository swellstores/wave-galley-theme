import type { SiteInfo, Translate } from 'ui-kit';
import { CONSENT_WORDS, consentLabels, Icon } from 'ui-kit';

// The store's cookie banner in Galley's own markup: the one section of theme/templates/cookie-banner.json, which the
// platform shows over every page in place of its own banner while the storefront's "Cookie banner" setting is on (the
// merchant's choice, never the theme's). A note from the counter: a paper card in a bottom corner (a sheet across the bottom on a
// phone) with a cookie drawn in the store's colors, the words, Accept all and Reject all side by side and alike, and
// Customize under them; Customize opens the settings, a menu card of the categories with a switch each. The platform
// drives it through its hooks (data-site-consent-*): it shows the card to a shopper who hasn't answered, opens and closes the
// settings, sets the switches to the current choice, keeps the answer and decides what runs. The words are Store text
// (consent), each blank one the platform's English.
export const schema = {
  label: 'Cookie note',
  fields: [
    { id: 'corner', type: 'select', label: 'Corner on wide screens', options: ['left', 'right'], default: 'left' },
    { id: 'cookie', type: 'select', label: 'Cookie drawing', options: ['show', 'hide'], default: 'show' },
  ],
} as const;

export const styles = `
& .note { position: fixed; bottom: 20px; inset-inline-start: 20px; z-index: 2147483500; box-sizing: border-box; width: min(440px, calc(100% - 40px)); max-height: calc(100vh - 40px); overflow-y: auto; padding: 22px 24px 18px; border: 1px solid var(--uk-color-line); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); color: var(--uk-color-ink); box-shadow: 0 18px 48px color-mix(in srgb, var(--uk-color-ink) 18%, transparent), 0 2px 6px color-mix(in srgb, var(--uk-color-ink) 8%, transparent); }
& .note.is-right { inset-inline: auto 20px; }
& .note-top { display: flex; align-items: center; gap: 14px; margin-bottom: 10px; }
& .note-mark { flex: none; display: grid; place-items: center; width: 54px; height: 54px; border-radius: var(--uk-radius-pill); background: var(--uk-color-muted-bg); }
& .note-mark svg { width: 40px; height: 40px; overflow: visible; }
& .note-mark .dough { fill: color-mix(in srgb, var(--uk-color-accent) 34%, var(--uk-color-tile)); stroke: var(--uk-color-accent-strong); stroke-width: 1.4; }
& .note-mark .bite { fill: var(--uk-color-muted-bg); }
& .note-mark .chip { fill: var(--uk-color-ink); }
& .note-mark .crumb { fill: var(--uk-color-accent); }
& .note-title { margin: 0; font-family: var(--uk-font-heading); font-size: 22px; font-weight: 600; line-height: 1.2; color: var(--uk-color-heading); }
& .note-text { margin: 0; font-size: var(--uk-text-sm); line-height: 1.55; color: var(--uk-color-text-muted); }
& .note-text a { color: var(--uk-color-ink); font-weight: 700; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
& .note-choices { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px; padding-top: 16px; border-top: 2px dotted var(--uk-color-line-strong); }
& .note-choice { width: 100%; min-height: 46px; }
& .note-more { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 44px; margin-top: 6px; padding: 0 12px; border: 0; border-radius: var(--uk-radius-pill); background: none; color: var(--uk-color-ink); font: inherit; font-size: var(--uk-text-sm); font-weight: 700; text-decoration: underline; text-decoration-color: var(--uk-color-line-strong); text-decoration-thickness: 1.5px; text-underline-offset: 4px; cursor: pointer; }
& .note-more .uk-icon { color: var(--uk-color-accent); }
& .note-more:focus-visible, & .prefs-close:focus-visible, & .prefs-switch:focus-visible { outline: 2px solid var(--uk-color-accent); outline-offset: 2px; }
@media (hover: hover) { & .note-more:hover { text-decoration-color: currentColor; } & .prefs-close:hover { background: var(--uk-color-muted-bg); } }
& .prefs { box-sizing: border-box; width: min(560px, calc(100% - 32px)); max-height: calc(100% - 32px); overflow-y: auto; padding: 26px 28px 24px; border: 1px solid var(--uk-color-line); border-radius: var(--uk-radius-lg); background: var(--uk-color-surface); color: var(--uk-color-ink); box-shadow: 0 30px 80px color-mix(in srgb, var(--uk-color-ink) 28%, transparent); }
& .prefs::backdrop { background: color-mix(in srgb, var(--uk-color-ink) 42%, transparent); backdrop-filter: blur(2px); }
& .prefs-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
& .prefs-title { margin: 6px 0 0; font-family: var(--uk-font-heading); font-size: 26px; font-weight: 600; line-height: 1.15; color: var(--uk-color-heading); }
& .prefs-close { flex: none; display: grid; place-items: center; width: 44px; height: 44px; margin: -6px 0 0; margin-inline-end: -10px; padding: 0; border: 0; border-radius: var(--uk-radius-pill); background: none; color: var(--uk-color-ink); font: inherit; font-size: 28px; line-height: 1; cursor: pointer; }
& .prefs-text { margin: 8px 0 0; font-size: var(--uk-text-sm); line-height: 1.55; color: var(--uk-color-text-muted); }
& .prefs-list { margin: 18px 0 20px; padding: 0; list-style: none; }
& .prefs-row { padding: 14px 0; border-bottom: 1px dashed var(--uk-color-line-strong); }
& .prefs-row:first-child { border-top: 1px dashed var(--uk-color-line-strong); }
& .prefs-line { display: flex; align-items: center; gap: 10px; }
& .prefs-name { margin: 0; font-family: var(--uk-font-heading); font-size: 18px; font-weight: 600; line-height: 1.25; color: var(--uk-color-heading); cursor: pointer; }
& .prefs-dots { flex: 1 1 24px; min-width: 24px; border-bottom: 2px dotted var(--uk-color-line-strong); transform: translateY(-4px); }
& .prefs-about { margin: 4px 0 0; padding-inline-end: 32px; font-size: var(--uk-text-sm); line-height: 1.5; color: var(--uk-color-text-muted); }
& .prefs-always { flex: none; margin-inline-end: 9px; padding: 5px 12px; border-radius: var(--uk-radius-pill); background: color-mix(in srgb, var(--uk-color-highlight) 13%, var(--uk-color-surface)); color: var(--uk-color-highlight); font-size: 12px; font-weight: 800; }
& .prefs-switch { flex: none; position: relative; box-sizing: content-box; width: 46px; height: 26px; margin: 0; border: 9px solid transparent; border-radius: var(--uk-radius-pill); background: var(--uk-color-line-strong); background-clip: padding-box; appearance: none; cursor: pointer; }
& .prefs-switch::after { content: ""; position: absolute; top: 3px; inset-inline-start: 3px; width: 20px; height: 20px; border-radius: 50%; background: var(--uk-color-surface); box-shadow: 0 1px 3px color-mix(in srgb, var(--uk-color-ink) 30%, transparent); }
& .prefs-switch:checked { background-color: var(--uk-color-accent); }
& .prefs-switch:checked::after { transform: translateX(calc(20px * var(--uk-dir, 1))); }
& .prefs-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
& .prefs-save { grid-column: 1 / -1; min-height: 48px; }
& .prefs-choice { width: 100%; min-height: 46px; }
@media (forced-colors: active) {
  & .prefs-switch { width: 24px; height: 24px; border-width: 10px; appearance: auto; }
  & .prefs-switch::after { content: none; }
}
@media (prefers-reduced-motion: no-preference) {
  & .note:not([hidden]) { animation: rise .32s cubic-bezier(.2, .8, .2, 1); }
  & .prefs[open] { animation: rise .26s cubic-bezier(.2, .8, .2, 1); }
  & .prefs-switch, & .prefs-switch::after { transition: background-color .16s ease, transform .16s ease; }
  & .note-mark svg { animation: wobble .9s .2s ease both; }
}
@keyframes rise { from { transform: translateY(14px); } to { transform: none; } }
@keyframes wobble { 0% { transform: rotate(-14deg); } 60% { transform: rotate(6deg); } 100% { transform: none; } }
@media (max-width: 699px) {
  & .note, & .note.is-right { inset-inline: 0; bottom: 0; width: 100%; max-height: 60vh; padding: 18px 18px max(12px, env(safe-area-inset-bottom)); border-width: 1px 0 0; border-radius: var(--uk-radius-lg) var(--uk-radius-lg) 0 0; box-shadow: 0 -12px 40px color-mix(in srgb, var(--uk-color-ink) 16%, transparent); }
  & .note-top { gap: 12px; margin-bottom: 6px; }
  & .note-mark { width: 46px; height: 46px; }
  & .note-mark svg { width: 34px; height: 34px; }
  & .note-title { font-size: 19px; }
  & .note-choices { margin-top: 12px; padding-top: 12px; }
  & .note-more { margin-top: 2px; }
  & .prefs { width: 100%; max-width: 100%; max-height: 88vh; margin: auto 0 0; padding: 22px 20px 20px; border-width: 1px 0 0; border-radius: var(--uk-radius-lg) var(--uk-radius-lg) 0 0; }
  & .prefs-title { font-size: 23px; }
  & .prefs-about { padding-inline-end: 0; }
}
`;

type Props = { site?: SiteInfo; t: Translate; corner?: string; cookie?: string };
const SWITCHES = ['analytics', 'marketing', 'preferences'] as const;

// A cookie with a bite out of it, in the store's colors (decorative).
function Cookie() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle className="dough" cx="19" cy="21" r="16" />
      <circle className="bite" cx="33.5" cy="8.5" r="7.5" />
      <path className="chip" d="M11 14.2c1.4-1 3.4-.4 3.7 1.3.3 1.6-1.2 3-2.8 2.6-1.7-.4-2.3-2.8-.9-3.9Z" />
      <path className="chip" d="M20.4 11.6c1.2-.6 2.7.2 2.7 1.6 0 1.3-1.4 2.1-2.6 1.6-1.2-.5-1.3-2.6-.1-3.2Z" />
      <path className="chip" d="M14.2 25.3c1.5-.9 3.6 0 3.7 1.8.1 1.7-1.8 2.8-3.3 2.1-1.5-.7-1.8-3-.4-3.9Z" />
      <path className="chip" d="M24.3 22.2c1.3-.8 3.1-.1 3.3 1.5.2 1.5-1.4 2.6-2.8 2-1.4-.6-1.8-2.7-.5-3.5Z" />
      <path className="chip" d="M8.6 21.3c.9-.5 2 .1 2 1.1s-1 1.6-1.9 1.2c-.9-.4-1-1.8-.1-2.3Z" />
      <path className="chip" d="M21.2 31c.9-.4 1.9.2 1.9 1.1 0 .9-1 1.5-1.8 1.1-.8-.4-.9-1.7-.1-2.2Z" />
      <circle className="crumb" cx="37.5" cy="18" r="1.3" />
      <circle className="crumb" cx="28" cy="1.6" r="1.1" />
      <circle className="crumb" cx="39" cy="12.5" r=".8" />
    </svg>
  );
}

export default function CookieNote({ site, t, corner, cookie }: Props) {
  const own = consentLabels(t);
  const w = (k: keyof typeof CONSENT_WORDS) => own[k] || CONSENT_WORDS[k];
  const privacy = site?.store?.policies?.find((p) => p.id === 'privacy');
  const linked = typeof privacy?.url === 'string' && privacy.url.startsWith('/') && !privacy.url.startsWith('//');
  return (
    <>
      <section className={`note${corner === 'right' ? ' is-right' : ''}`} data-site-consent-banner="" aria-labelledby="cookie-note-title" data-site-consent-saved={w('saved')} hidden>
        <div className="note-top">
          {cookie === 'hide' ? null : <span className="note-mark"><Cookie /></span>}
          <h2 className="note-title" id="cookie-note-title">{w('title')}</h2>
        </div>
        <p className="note-text">{w('text')}{linked ? <>{' '}<a href={privacy?.url}>{w('privacy_link')}</a></> : null}</p>
        <div className="note-choices">
          <button type="button" className="uk-button uk-button--primary note-choice" data-site-consent-accept="">{w('accept')}</button>
          <button type="button" className="uk-button uk-button--primary note-choice" data-site-consent-reject="">{w('reject')}</button>
        </div>
        <button type="button" className="note-more" data-site-consent-customize=""><Icon name="sliders" size={16} />{w('customize')}</button>
      </section>
      <dialog className="prefs" data-site-consent-prefs="" aria-labelledby="cookie-note-prefs-title">
        <div className="prefs-head">
          <h2 className="prefs-title" id="cookie-note-prefs-title">{w('customize_title')}</h2>
          <button type="button" className="prefs-close" data-site-consent-close="" aria-label={w('close')}>×</button>
        </div>
        <p className="prefs-text">{w('customize_text')}</p>
        <ul className="prefs-list">
          <li className="prefs-row">
            <div className="prefs-line"><p className="prefs-name">{w('essential')}</p><span className="prefs-dots" /><span className="prefs-always">{w('always_on')}</span></div>
            <p className="prefs-about">{w('essential_text')}</p>
          </li>
          {SWITCHES.map((k) => (
            <li key={k} className="prefs-row">
              <div className="prefs-line">
                <label className="prefs-name" htmlFor={`cookie-note-${k}`}>{w(k)}</label>
                <span className="prefs-dots" />
                <input type="checkbox" role="switch" className="prefs-switch" id={`cookie-note-${k}`} data-site-consent-category={k} aria-describedby={`cookie-note-${k}-about`} />
              </div>
              <p className="prefs-about" id={`cookie-note-${k}-about`}>{w(`${k}_text`)}</p>
            </li>
          ))}
        </ul>
        <div className="prefs-actions">
          <button type="button" className="uk-button uk-button--primary prefs-save" data-site-consent-save="">{w('save')}</button>
          <button type="button" className="uk-button uk-button--secondary prefs-choice" data-site-consent-accept="">{w('accept')}</button>
          <button type="button" className="uk-button uk-button--secondary prefs-choice" data-site-consent-reject="">{w('reject')}</button>
        </div>
      </dialog>
    </>
  );
}
