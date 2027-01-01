function formatPrice(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
