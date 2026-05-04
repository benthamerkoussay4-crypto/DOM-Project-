
function updateTotal() {
  const items = document.querySelectorAll(".cart-item");

  let total = 0;

  items.forEach(function (item) {
    const price = parseFloat(item.querySelector(".item-price").textContent);
    const quantity = parseInt(item.querySelector(".item-quantity").textContent);

    total += price * quantity;
  });

  document.getElementById("total-price").textContent = total.toFixed(2);
}


document.addEventListener("DOMContentLoaded", function () {

  const cartItems = document.querySelectorAll(".cart-item");

  cartItems.forEach(function (item) {

    
    item.querySelector(".btn-increase").addEventListener("click", function () {
      const qty = item.querySelector(".item-quantity");
      qty.textContent = parseInt(qty.textContent) + 1;
      updateTotal();
    });

    
    item.querySelector(".btn-decrease").addEventListener("click", function () {
      const qty = item.querySelector(".item-quantity");
      let current = parseInt(qty.textContent);

      if (current > 0) {
        qty.textContent = current - 1;
        updateTotal();
      }
    });

    
    item.querySelector(".btn-delete").addEventListener("click", function () {
      item.remove();
      updateTotal();
    });

   
    item.querySelector(".btn-heart").addEventListener("click", function () {
      this.classList.toggle("liked");
    });

  });

 
  updateTotal();

});