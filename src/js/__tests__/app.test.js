import { ErrorRepository } from "../app.js";

test("существующая ошибка", () => {
  const repo = new ErrorRepository();
  const result = repo.translate(404);
  expect(result).toBe("Not found");
});

test("несуществующая ошибка", () => {
  const repo = new ErrorRepository();
  const result = repo.translate(405);
  expect(result).toBe("Unknown error");
});
