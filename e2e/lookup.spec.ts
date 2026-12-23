import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import matter from "gray-matter";
import { waitForHydration, watchErrors } from "./helpers";

const url = "/docs/id-lookup";
const read = (file: string) => fs.readFileSync(path.join(process.cwd(), "content", "docs", file), "utf8");
const { teams } = matter(read("01-id-lookup.md")).data as { teams: { name: string; abbrev: string; id: number }[] };

/** Rows as /api/lookup/players sends them. */
const PLAYERS = [
  [8_478_402, "Connor McDavid", "C", "EDM", 97, "EDM", "20262027"],
  [8_483_515, "Juraj Slafkovský", "L", "MTL", 20, "MTL", "20262027"],
  [8_447_400, "Wayne Gretzky", "C", null, 99, "NYR", "19981999"],
  [8_479_318, "Auston Matthews", "C", "TOR", 34, "TOR", "20262027"],
];

/** Opens the page with a stubbed player list. `count()` is how often the list was requested. */
async function open(page: Page) {
  let requests = 0;
  await page.route("**/api/lookup/players", (route) => {
    requests += 1;
    return route.fulfill({ json: PLAYERS });
  });
  await page.goto(url);
  await waitForHydration(page);
  const teamCard = page.getByRole("region", { name: "Team ID" });
  const playerCard = page.getByRole("region", { name: "Player ID" });
  return {
    teamCard,
    playerCard,
    team: teamCard.getByRole("combobox"),
    filter: playerCard.getByRole("combobox", { name: "Filter by team" }),
    player: playerCard.getByRole("combobox", { name: "Player" }),
    options: page.getByRole("option"),
    count: () => requests,
  };
}

test("the team list matches the table in Core concepts", () => {
  const rows = [...read("01-get-started/concepts.md").matchAll(/^\| ([^|]+) \| `([A-Z]{3})` \| (\d+) \|/gm)];
  expect(teams).toHaveLength(32);
  expect(teams).toEqual(rows.map(([, name, abbrev, id]) => ({ name, abbrev, id: Number(id) })));
});

test("the sidebar category is itself the link to the page", async ({ page }) => {
  await page.goto("/docs/get-started/introduction");
  await page.getByRole("navigation", { name: "Documentation" }).getByRole("link", { name: "ID lookup" }).click();
  await expect(page).toHaveURL(url);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("ID lookup");
});

test("team lookup lists all 32 teams, filters, and shows the ID", async ({ page, baseURL }) => {
  const errors = watchErrors(page, new URL(baseURL!).origin);
  const { teamCard, team, options, count } = await open(page);
  await team.click();
  await expect(options).toHaveCount(32);
  await team.fill("montreal");
  await expect(options).toHaveCount(1);
  await options.first().click();
  await expect(team).toHaveValue("Montréal Canadiens");
  await expect(teamCard.getByText("8", { exact: true })).toBeVisible();

  // Keyboard, by abbreviation.
  await team.fill("uta");
  await team.press("Enter");
  await expect(teamCard.getByText("68", { exact: true })).toBeVisible();
  expect(count(), "the team box needs no player list").toBe(0);
  expect(errors).toEqual([]);
});

test("player lookup finds any player with one request in total", async ({ page }) => {
  const { playerCard, player, options, count } = await open(page);
  await player.click();
  await expect(page.getByText("Type at least 2 letters.")).toBeVisible();
  await player.fill("slafkovsky");
  await options.first().click();
  await expect(playerCard.getByText("8483515")).toBeVisible();
  await expect(playerCard.getByText("Montréal Canadiens · Left wing · #20")).toBeVisible();

  await player.fill("gretz");
  await player.press("Enter");
  await expect(playerCard.getByText("8447400")).toBeVisible();
  await expect(playerCard.getByText("Center · Last played 1998-99 for New York Rangers")).toBeVisible();
  expect(count()).toBe(1);
});

test("choosing a team lists only its players", async ({ page }) => {
  const { playerCard, filter, player, options } = await open(page);
  await filter.fill("oilers");
  await filter.press("Enter");
  await player.click();
  await expect(options).toHaveText([/Connor McDavid/]);
  await player.fill("matthews");
  await expect(page.getByText("No player matches.")).toBeVisible();

  await playerCard.getByRole("button", { name: /^Clear filter/ }).click();
  await player.fill("matthews");
  await expect(options).toHaveText([/Auston Matthews/]);
});

test("a failed player list can be retried", async ({ page }) => {
  const { player, options } = await open(page);
  await page.route("**/api/lookup/players", (route) => route.fulfill({ status: 502, json: { error: "down" } }), { times: 1 });
  await player.click();
  await expect(page.getByText("The player list didn't load.")).toBeVisible();
  await player.fill("mcdavid");
  await expect(options).toHaveText([/Connor McDavid/]);
});

test("lookup boxes stack on a phone and lists stay on screen @mobile", async ({ page }) => {
  const { teamCard, playerCard, team, options } = await open(page);
  const [a, b] = [await teamCard.boundingBox(), await playerCard.boundingBox()];
  expect(b!.y).toBeGreaterThan(a!.y + a!.height - 1);
  await team.click();
  await expect(options.first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});
