const backToTop = document.querySelector('.back-to-top');
const pageFooter = document.querySelector('.site-footer');

function updateBackToTop() {
  const footerNear = pageFooter && pageFooter.getBoundingClientRect().top <= window.innerHeight + 40;
  backToTop.classList.toggle('is-visible', window.scrollY > 500 && !footerNear);
}

window.addEventListener('scroll', updateBackToTop, { passive: true });
window.addEventListener('resize', updateBackToTop);
backToTop.addEventListener('click', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
});
updateBackToTop();
