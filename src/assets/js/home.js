const background = document.querySelector(".background-illustration");
const heroPath = background?.querySelector(".bg-item path");

if (background && heroPath) {
  const show = (e) => {
    const link = e.target.closest?.("a[data-path]");
    if (!link) return;
    heroPath.setAttribute("d", link.dataset.path);
    background.classList.add("is-item");
  };

  const hide = (e) => {
    if (e.relatedTarget?.closest?.("a[data-path]")) return;
    background.classList.remove("is-item");
  };

  document.querySelectorAll(".items-list").forEach((list) => {
    list.addEventListener("pointerover", show);
    list.addEventListener("pointerout", hide);
    list.addEventListener("focusin", show);
    list.addEventListener("focusout", hide);
  });
}