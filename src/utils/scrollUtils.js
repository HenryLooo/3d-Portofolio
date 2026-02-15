/**
 * Returns opacity (0-1) for a section based on scroll offset.
 * Fully visible between `start` and `end`, fades in/out over `fadeDuration`.
 */
export function sectionOpacity(offset, start, end, fadeDuration = 0.02) {
  if (offset <= start - fadeDuration || offset >= end + fadeDuration) return 0;
  if (offset >= start && offset <= end) return 1;
  if (offset < start) return (offset - (start - fadeDuration)) / fadeDuration;
  return (end + fadeDuration - offset) / fadeDuration;
}

/**
 * Applies opacity + visibility to a DOM ref based on scroll offset.
 * Call inside useFrame for smooth per-frame updates without React re-renders.
 */
export function applyScrollVisibility(ref, offset, start, end) {
  if (!ref.current) return;
  const opacity = sectionOpacity(offset, start, end);
  ref.current.style.opacity = opacity;
  ref.current.style.visibility = opacity > 0.01 ? "visible" : "hidden";
  ref.current.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
}
