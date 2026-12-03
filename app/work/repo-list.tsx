"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface Repo {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
}

const ALL = "All";

/** The language filter and the list it filters. The data comes from the server page. */
export function RepoList({ repos, languages }: { repos: Repo[]; languages: [string, number][] }) {
  const [lang, setLang] = useState(ALL);
  const filtered = lang === ALL ? repos : repos.filter((r) => r.language === lang);

  return (
    <>
      {repos.length > 0 && (
        <div role="group" aria-label="Filter by language" className="mt-8 flex flex-wrap gap-x-4 gap-y-1">
          {[[ALL, repos.length] as const, ...languages].map(([name, count]) => (
            <button
              key={name}
              type="button"
              onClick={() => setLang(name)}
              aria-pressed={lang === name}
              className={cn("small", lang === name ? "font-medium" : "text-muted hover:text-ink")}
            >
              {name} <span className="tabular-nums">{count}</span>
            </button>
          ))}
        </div>
      )}

      <ul className="mt-10 space-y-6">
        {filtered.map((repo) => (
          <li key={repo.name} className="grid gap-x-6 gap-y-0.5 sm:grid-cols-[1fr_auto]">
            <a href={repo.url} target="_blank" rel="noopener noreferrer" className="link h-item">
              {repo.name}
            </a>
            <p className="small text-muted tabular-nums sm:text-right">
              {repo.language}
              {repo.stars > 0 && ` · ${repo.stars} ★`}
            </p>
            {repo.description && <p className="text-muted sm:col-span-2">{repo.description}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
