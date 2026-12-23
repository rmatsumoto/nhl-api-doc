"use client";

import { useState, useTransition } from "react";
import type { Team } from "@/lib/content";
import { fold, matches, type PlayerRow } from "@/lib/lookup";
import { Combobox, type ComboOption } from "./combobox";
import { CopyButton } from "./copy-button";

const POSITIONS: Record<string, string> = { C: "Center", L: "Left wing", R: "Right wing", D: "Defense", G: "Goalie" };
const MAX_RESULTS = 50;
/** A row without its ID and name. */
type PlayerFields = PlayerRow extends [number, string, ...infer Rest] ? Rest : never;

/** "19981999" → "1998-99" */
const season = (s: string) => `${s.slice(0, 4)}-${s.slice(6)}`;
const lastName = (name: string) => name.slice(name.indexOf(" ") + 1);

function Card({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-4 rounded-2xl border border-border bg-bg p-5 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-fg">{title}</h2>
        <p className="mt-1 text-sm text-fg-muted">{hint}</p>
      </div>
      {children}
    </section>
  );
}

/** The answer: the ID in large type with a copy button, or a prompt while nothing is picked. */
function Result({ id, name, detail, prompt }: { id?: number; name?: string; detail?: string; prompt: string }) {
  return (
    <div aria-live="polite" className="mt-auto flex min-h-32 flex-col justify-center rounded-xl bg-bg-subtle px-4 py-3">
      {id === undefined ? (
        <p className="text-center text-sm text-fg-subtle">{prompt}</p>
      ) : (
        <>
          <p className="text-sm font-medium text-fg">{name}</p>
          <div className="mt-1 flex items-center justify-between gap-3">
            <p className="font-mono text-3xl font-semibold tracking-tight text-accent">{id}</p>
            <CopyButton text={String(id)} label="Copy ID" />
          </div>
          <p className="mt-1 text-[13px] text-fg-muted">{detail}</p>
        </>
      )}
    </div>
  );
}

function TeamPicker({
  label,
  placeholder,
  teams,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  teams: Team[];
  value: Team | null;
  onChange: (team: Team | null) => void;
}) {
  // What's being typed; null shows the picked team.
  const [draft, setDraft] = useState<string | null>(null);
  const query = fold(draft ?? "");
  const options = teams
    .filter((t) => matches(fold(`${t.name} ${t.abbrev}`), query))
    .map((t): ComboOption => ({ key: t.abbrev, label: t.name, detail: t.abbrev }));

  return (
    <Combobox
      label={label}
      placeholder={placeholder}
      text={draft ?? value?.name ?? ""}
      options={options}
      empty="No team matches."
      onText={setDraft}
      onPick={(key) => {
        setDraft(null);
        onChange(teams.find((t) => t.abbrev === key) ?? null);
      }}
      onClose={() => setDraft(null)}
      onClear={value ? () => onChange(null) : undefined}
    />
  );
}

function TeamLookup({ teams }: { teams: Team[] }) {
  const [team, setTeam] = useState<Team | null>(null);
  return (
    <Card title="Team ID" hint="Pick one of the 32 teams, or type to search.">
      <TeamPicker label="Team" placeholder="Search by city, name or abbreviation" teams={teams} value={team} onChange={setTeam} />
      <Result id={team?.id} name={team?.name} detail={`Abbreviation: ${team?.abbrev}`} prompt="Pick a team to see its ID." />
    </Card>
  );
}

/** Players for a query and team: active ones first, then by last name. */
function findPlayers(players: PlayerRow[], query: string, team: string | undefined): PlayerRow[] {
  if (!team && query.length < 2) return [];
  return players
    .filter((p) => (!team || p[3] === team) && matches(fold(p[1]), query))
    .toSorted((a, b) => Number(b[3] !== null) - Number(a[3] !== null) || lastName(a[1]).localeCompare(lastName(b[1])))
    .slice(0, team ? undefined : MAX_RESULTS);
}

function playerDetail(player: PlayerRow, teams: Team[]): string {
  const [position, team, sweater, lastTeam, lastSeason] = player.slice(2) as PlayerFields;
  const name = (abbrev: string) => teams.find((t) => t.abbrev === abbrev)?.name ?? abbrev;
  const parts = [POSITIONS[position] ?? position];
  if (team) {
    parts.unshift(name(team));
    if (sweater !== null) parts.push(`#${sweater}`);
  } else {
    parts.push(["Last played", lastSeason && season(lastSeason), lastTeam && `for ${name(lastTeam)}`].filter(Boolean).join(" "));
  }
  return parts.join(" · ");
}

function PlayerLookup({ teams }: { teams: Team[] }) {
  const [players, setPlayers] = useState<PlayerRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();
  const [team, setTeam] = useState<Team | null>(null);
  const [player, setPlayer] = useState<PlayerRow | null>(null);
  const [draft, setDraft] = useState<string | null>(null);

  // The list is only downloaded once someone uses the search. After that, searching is local.
  function load() {
    if (players || pending) return;
    setFailed(false);
    startTransition(async () => {
      try {
        const res = await fetch("/api/lookup/players");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const rows = (await res.json()) as PlayerRow[];
        startTransition(() => setPlayers(rows));
      } catch {
        startTransition(() => setFailed(true));
      }
    });
  }

  const query = fold(draft ?? "").trim();
  const options = findPlayers(players ?? [], query, team?.abbrev).map((p): ComboOption => ({
    key: String(p[0]),
    label: p[1],
    detail: [p[3] ?? (p[6] ? `last ${season(p[6])}` : "inactive"), p[2]].join(" · "),
  }));

  let empty = "No player matches.";
  if (failed) empty = "The player list didn't load. Type again to retry.";
  else if (!players) empty = "Loading players…";
  else if (!team && query.length < 2) empty = "Type at least 2 letters.";

  return (
    <Card title="Player ID" hint="Search any player by name. Choosing a team first narrows the list.">
      <TeamPicker
        label="Filter by team (optional)"
        placeholder="All teams"
        teams={teams}
        value={team}
        onChange={(t) => {
          setTeam(t);
          setPlayer(null);
          setDraft(null);
        }}
      />
      <Combobox
        label="Player"
        placeholder={team ? `Search ${team.name} players` : "Search by name"}
        text={draft ?? player?.[1] ?? ""}
        options={options}
        empty={empty}
        onOpen={load}
        onText={(text) => {
          setDraft(text);
          load();
        }}
        onPick={(key) => {
          setDraft(null);
          setPlayer(players?.find((p) => String(p[0]) === key) ?? null);
        }}
        onClose={() => {
          if (player) setDraft(null);
        }}
        onClear={
          player
            ? () => {
                setPlayer(null);
                setDraft(null);
              }
            : undefined
        }
      />
      <Result id={player?.[0]} name={player?.[1]} detail={player ? playerDetail(player, teams) : undefined} prompt="Pick a player to see their ID." />
    </Card>
  );
}

export function IdLookup({ teams }: { teams: Team[] }) {
  return (
    <div className="mt-8 grid gap-5 md:grid-cols-2">
      <TeamLookup teams={teams} />
      <PlayerLookup teams={teams} />
    </div>
  );
}
