function applyDiscount(total, code) {
  if (code === "PROMO10") return total * 0.9;
  if (code === "PROMO20") return total * 0.8;
  return total;
}

module.exports = { applyDiscount };
