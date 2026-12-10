import { parseSettingsFromUrl, buildUrl } from './services/path.js';

export function initSettings() {
  const form = document.querySelector('[data-settings-form]');
  if (!form) return;

  const settings = parseSettingsFromUrl();
  const closeLink = document.querySelector('[data-settings-close]');

  form.elements.locale.value = settings.locale;
  form.elements.age.checked = settings.age === 'kids';
  form.elements.animations.checked = settings.animations === 'on';
  form.elements.mustache.checked = settings.mustache === 'on';

  const homeUrl = buildUrl(settings);
  closeLink?.setAttribute('href', homeUrl);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    window.location.assign(
      buildUrl({
        locale: data.get('locale'),
        age: data.has('age') ? 'kids' : 'items',
        animations: data.has('animations') ? 'on' : 'off',
        mustache: data.has('mustache') ? 'on' : 'off',
      })
    );
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') window.location.assign(homeUrl);
  });

  document.getElementById('settings-title')?.focus();
}
