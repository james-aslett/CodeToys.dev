/** How fast the code pattern moves compared with the page: 0.5 = half speed. */
const PARALLAX_SPEED = 0.5

/**
 * Makes the tiled code pattern drift more slowly than the page as it scrolls,
 * by keeping the --pattern-offset CSS variable in step with the scroll position.
 * Call once, at startup.
 */
export function usePatternParallax() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0

  function update() {
    frame = 0
    const offset = reducedMotion.matches ? 0 : window.scrollY * PARALLAX_SPEED
    document.documentElement.style.setProperty('--pattern-offset', `${offset}px`)
  }

  // Scroll events can fire many times a frame, so update at most once per frame
  window.addEventListener(
    'scroll',
    () => {
      if (!frame) frame = requestAnimationFrame(update)
    },
    { passive: true },
  )
  reducedMotion.addEventListener('change', update)
  update()
}
