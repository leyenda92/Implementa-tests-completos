const { applyDiscount } = require("../src/discounts");

describe("Descuentos", () => {
  test("aplica PROMO10", () => {
    expect(applyDiscount(100, "PROMO10")).toBe(90);
  });

  test("aplica PROMO20", () => {
    expect(applyDiscount(100, "PROMO20")).toBe(80);
  });

  test("sin código de descuento", () => {
    expect(applyDiscount(100)).toBe(100);
  });

  test("código inválido no aplica descuento", () => {
    expect(applyDiscount(100, "INVALIDO")).toBe(100);
  });
});
