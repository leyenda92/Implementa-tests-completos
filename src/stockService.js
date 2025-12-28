test("checkStock retorna true (mock)", async () => {
  stockService.checkStock.mockResolvedValue(true);

  const result = await stockService.checkStock(1, 1);

  expect(stockService.checkStock).toHaveBeenCalledWith(1, 1);
  expect(result).toBe(true);
});
