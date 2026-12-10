// Only the link pointing to the destination page and the destination <h1> share the
// `item-title` view-transition name, so related/list links can't be paired with unrelated
// elements on the next page. The current page's <h1> (if any) gives up the name to avoid
// a duplicate on the old page. `pageswap` runs right before the old page is snapshotted.
window.addEventListener('pageswap', (event) => {
  if (!event.viewTransition || !event.activation?.entry) return;

  const { pathname } = new URL(event.activation.entry.url);
  document.querySelectorAll('.page-title').forEach((title) => {
    title.style.setProperty('view-transition-name', 'none');
  });
  document.querySelectorAll('a[data-item-tab]').forEach((link) => {
    if (link.pathname === pathname) {
      link.style.setProperty('view-transition-name', 'item-title');
    }
  });
});

// Restores state when the page is shown from the back/forward cache.
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  document.querySelectorAll('a[data-item-tab]').forEach((link) => {
    link.style.removeProperty('view-transition-name');
  });
  document.querySelectorAll('.page-title').forEach((title) => {
    title.style.setProperty('view-transition-name', 'item-title');
  });
});
