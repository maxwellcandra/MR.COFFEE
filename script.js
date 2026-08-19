document.addEventListener('DOMContentLoaded', () => {
  const product = document.getElementById('product');
  const quantity = document.getElementById('quantity');
  const checkboxes = document.querySelectorAll('.addons input[type="checkbox"]');
  const totalDisplay = document.getElementById('total');

  function calculateTotal() {
    const basePrice = parseFloat(product.value) || 0;
    const qty = parseInt(quantity.value) || 1;

    let addonTotal = 0;
    checkboxes.forEach(cb => {
      if (cb.checked) {
        addonTotal += parseFloat(cb.value);
      }
    });

    const total = (basePrice + addonTotal) * qty;
    totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
  }

  product.addEventListener('change', calculateTotal);
  quantity.addEventListener('input', calculateTotal);
  checkboxes.forEach(cb => cb.addEventListener('change', calculateTotal));
});

const orderButton = document.querySelector('.order-button');
orderButton.addEventListener('click', () => {
  alert('Thank you! Your order has been placed.');
});
