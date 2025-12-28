const { calculateTotal, checkout } = require("../src/cart");
const stockService = require("../src/stockService");

jest.mock("../src/stockService", () => ({
  checkStock: jest.fn()
}));

describe("🛒 Carrito de compras", () => {
  const cart = [
    { id: 1, name: "Producto A", price: 100, qty: 2 },
    { id: 2, name: "Producto B", price: 50, qty: 1 }
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("calcula el total correctamente", () => {
    const total = calculateTotal(cart);
    expect(total).toBe(250);
  });

  test("aplica descuento PROMO10", async () => {
    stockService.checkStock.mockResolvedValue(true);

    const total = await checkout(cart, "PROMO10");

    expect(stockService.checkStock).toHaveBeenCalled();
    expect(total).toBe(225);
  });

  test("lanza error si no hay stock", async () => {
    stockService.checkStock.mockResolvedValue(false);

    await expect(checkout(cart)).rejects.toThrow("Stock insuficiente");
  });

  test("checkStock retorna true (mock)", async () => {
    stockService.checkStock.mockResolvedValue(true);

    const result = await stockService.checkStock(1, 1);

    expect(stockService.checkStock).toHaveBeenCalledWith(1, 1);
    expect(result).toBe(true);
  });
});
