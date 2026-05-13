import { Team } from "../app.js";

test("добавление в команду", () => {
  const team = new Team();
  const char1 = { name: "Мечник" };
  team.add(char1);
  expect(team.members.has(char1)).toBe(true);
});