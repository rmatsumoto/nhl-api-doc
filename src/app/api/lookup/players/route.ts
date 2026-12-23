import { cacheLife } from "next/cache";
import { connection } from "next/server";
import type { PlayerRow } from "@/lib/lookup";

/**
 * Every player for the ID lookup page, from the search service behind NHL.com. One upstream call
 * returns the whole list, so the browser can search it without any further requests.
 */
const SOURCE = "https://search.d3.nhle.com/api/v1/search/player?culture=en-us&q=*&limit=50000";

interface SearchPlayer {
  playerId: string;
  name: string;
  positionCode: string;
  teamAbbrev: string | null;
  lastTeamAbbrev: string | null;
  lastSeasonId: string | null;
  sweaterNumber: number | null;
  active: boolean;
}

async function getPlayers(): Promise<PlayerRow[]> {
  "use cache";
  cacheLife("hours");
  const res = await fetch(SOURCE, {
    headers: { "User-Agent": "nhl-api-doc (+https://github.com/rmatsumoto/nhl-api-doc)", Accept: "application/json" },
    signal: AbortSignal.timeout(25_000),
  });
  if (!res.ok) throw new Error(`Player search returned ${res.status}`);
  const players = (await res.json()) as SearchPlayer[];
  const rows = players
    // The rest were drafted or signed but never played in the NHL.
    .filter((p) => p.active || p.lastSeasonId)
    .map((p): PlayerRow => [
      Number(p.playerId),
      p.name,
      p.positionCode,
      p.active ? p.teamAbbrev : null,
      p.sweaterNumber,
      p.lastTeamAbbrev,
      p.lastSeasonId,
    ]);
  // Don't cache an empty or cut-off answer.
  if (rows.length < 1000) throw new Error(`Player search returned only ${rows.length} players`);
  return rows;
}

export async function GET() {
  // Run at request time, so building the site never depends on the NHL being reachable.
  await connection();
  try {
    return Response.json(await getPlayers(), {
      headers: { "cache-control": "public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400" },
    });
  } catch (e) {
    console.error("Player list failed:", e);
    return Response.json({ error: "The player list is unavailable" }, { status: 502, headers: { "cache-control": "no-store" } });
  }
}
