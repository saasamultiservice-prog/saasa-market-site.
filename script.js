const filters = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  products.forEach(product => {
    product.hidden = category !== 'all' && product.dataset.category !== category;
  });
}));
document.querySelectorAll('.order').forEach(button => button.addEventListener('click', () => {
  const product = button.dataset.product;
  const message = `Bonjour SAASA MARKET, je souhaite avoir des informations sur : ${product}.`;
  window.open(`https://wa.me/22603270680?text=${encodeURIComponent(message)}`, '_blank');
}));