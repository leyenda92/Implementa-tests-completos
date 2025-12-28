const { applyDiscount } = require("./discounts");
const { checkStock } = require("./stockService");

function calculateTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

async function checkout(cart, promoCode) {
  for (const item of cart) {
    const hasStock = await checkStock(item.id, item.qty);
    if (!hasStock) throw new Error("Stock insuficiente");
  }

  const total = calculateTotal(cart);
  return applyDiscount(total, promoCode);
}

module.exports = { calculateTotal, checkout };
