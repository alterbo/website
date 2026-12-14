// Tags the navigation between two scenes of the same item (.../item/2/ -> .../item/3/) with
// a view-transition type giving its direction, so the CSS can slide the scene and nudge the
// arrow accordingly. Types set in `pageswap` only apply to the old page and the ones set in
// `pagereveal` to the new one, so both sides compute the same type.
const sceneOf = (url) => {
  const parts = new URL(url).pathname.split('/').filter(Boolean);
  return { base: parts.slice(0, -1).join('/'), page: Number(parts.at(-1)) };
};

const sceneDirection = (fromUrl, toUrl) => {
  if (!fromUrl || !toUrl) return null;
  const from = sceneOf(fromUrl);
  const to = sceneOf(toUrl);
  if (from.base !== to.base || !Number.isInteger(from.page) || !Number.isInteger(to.page)) return null;
  if (to.page === from.page) return null;
  return to.page > from.page ? 'scene-forward' : 'scene-backward';
};

window.addEventListener('pageswap', (event) => {
  if (!event.viewTransition) return;
  const direction = sceneDirection(location.href, event.activation?.entry?.url);
  if (direction) event.viewTransition.types.add(direction);
});

window.addEventListener('pagereveal', (event) => {
  if (!event.viewTransition) return;
  const direction = sceneDirection(navigation.activation?.from?.url, location.href);
  if (direction) event.viewTransition.types.add(direction);
});
