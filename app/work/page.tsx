import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GITHUB_URL } from "@/data/site";
import { repoDescriptions } from "@/data/repo-descriptions";
import repoData from "@/public/repos.json";
import { RepoList, type Repo } from "./repo-list";

/* repos.json is written by `npm run repos` and shipped with the deploy.
   Most recently updated first: stars are too few to sort by. */
const REPOS: Repo[] = (repoData as (Repo & { updated_at: string })[])
  .slice()
  .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
  .map(({ name, description, url, language, stars }) => ({
    name,
    url,
    language,
    stars,
    description: description || repoDescriptions[name] || null,
  }));

const LANGUAGES = (() => {
  const counts = new Map<string, number>();
  for (const r of REPOS) {
    if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
})();

export default function WorkPage() {
  return (
    <>
      <SiteHeader home={false} />
      <main id="main-content" className="col pt-14 sm:pt-20">
        <h1 className="h-page">All public repositories</h1>
        <p className="mt-4 text-muted">
          Everything on GitHub, most recently updated first. {REPOS.length} repositories.
        </p>

        <RepoList repos={REPOS} languages={LANGUAGES} />

        <p className="mt-12">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link">
            Profile on GitHub
          </a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
