describe("Testing asíncrono", () => {
  jest.useFakeTimers();

  function delayedSum(a, b) {
    return new Promise((resolve) => {
      setTimeout(() => resolve(a + b), 1000);
    });
  }

  test("resuelve promesa con timeout", async () => {
    const promise = delayedSum(2, 3);

    jest.advanceTimersByTime(1000);

    await expect(promise).resolves.toBe(5);
  });
});
