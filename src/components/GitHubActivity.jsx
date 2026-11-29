import { useEffect, useState } from "react";

const USERNAME = "Ksh-16";
const CACHE_KEY = "gh-repos-v1";

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable, ignore */
  }
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "numeric" });

export default function GitHubActivity() {
  const [repos, setRepos] = useState(readCache);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (repos) return;
    const controller = new AbortController();

    fetch(
      `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=12`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub request failed");
        return res.json();
      })
      .then((data) => {
        const cleaned = data
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            language: r.language,
            stars: r.stargazers_count,
            pushed: r.pushed_at,
            url: r.html_url,
          }));
        writeCache(cleaned);
        setRepos(cleaned);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(true);
      });

    return () => controller.abort();
  }, [repos]);

  return (
    <section className="github-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">From the workshop</p>
          <h2>Recent repositories<span className="heading-period">.</span></h2>
        </div>
        <a className="text-link" href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer">
          GitHub profile <span aria-hidden="true">↗</span>
        </a>
      </div>

      {error && (
        <p className="github-message" role="status">
          Couldn't load repositories right now.{" "}
          <a href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer">
            View my GitHub →
          </a>
        </p>
      )}

      {!repos && !error && (
        <p className="github-message mono" role="status">Loading repositories…</p>
      )}

      {repos && repos.length === 0 && (
        <p className="github-message">No public repositories yet.</p>
      )}

      {repos && repos.length > 0 && (
        <div className="github-list">
          {repos.map((r) => (
            <a
              key={r.id}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="github-repo"
            >
              <span className="mono">Updated {formatDate(r.pushed)}</span>
              <h3>{r.name}<span aria-hidden="true">↗</span></h3>
              <p>{r.description || "No description yet."}</p>
              <span className="github-language">{r.language || "Repository"}{r.stars > 0 && ` · ${r.stars} stars`}</span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}