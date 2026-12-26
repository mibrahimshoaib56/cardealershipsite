/**
 * Smooth-scroll to a section ID with 80px navbar offset.
 * Used by nav links and any internal anchor CTAs.
 */
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 88; // 80px nav + 8px breathing room
  window.scrollTo({ top: y, behavior: 'smooth' });
}
