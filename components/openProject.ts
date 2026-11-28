/** Abre la ficha de un proyecto: cambia el #hash y ProjectOverlay lo escucha. */
export function openProject(slug: string) {
  if (window.location.hash === `#${slug}`) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = slug;
  }
}
