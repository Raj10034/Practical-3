let totalQty = 0;
let totalPrice = 0;

let quantities = [1,1,1,1];

function changeQty(index, change) {
  quantities[index] += change;
  if (quantities[index] < 1) quantities[index] = 1;
  document.getElementById(`qty${index}`).innerText = quantities[index];
}

function addToCart(price, index) {
  let qty = quantities[index];
  totalQty += qty;
  totalPrice += price * qty;

  document.getElementById("cartQty").innerText = totalQty;
  document.getElementById("totalPrice").innerText = totalPrice;
}
