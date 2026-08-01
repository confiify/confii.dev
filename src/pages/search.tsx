import { useEffect, useMemo, useState, type ReactNode } from "react";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import Link from "@docusaurus/Link";
import styles from "./search.module.css";

type SearchEntry = {
  title: string;
  description: string;
  url: string;
  content: string;
};

export default function SearchPage(): ReactNode {
  const [entries, setEntries] = useState<SearchEntry[]>([]);
  const [query, setQuery] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/search-index.json")
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<SearchEntry[]>;
      })
      .then(setEntries)
      .catch(() => setFailed(true));
  }, []);

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return entries
      .map((entry) => {
        const title = entry.title.toLowerCase();
        const haystack =
          `${title} ${entry.description} ${entry.content}`.toLowerCase();
        const score = terms.reduce(
          (total, term) =>
            total +
            (title.includes(term) ? 5 : 0) +
            (haystack.includes(term) ? 1 : 0),
          0,
        );
        return { entry, score };
      })
      .filter(({ score }) => score >= terms.length)
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
  }, [entries, query]);

  return (
    <Layout
      title="Search"
      description="Search Confii documentation, features, examples, and articles."
    >
      <main className="container margin-vert--xl">
        <div className={styles.shell}>
          <p className="eyebrow">Local site search</p>
          <Heading as="h1">Find an answer</Heading>
          <p>
            Search documentation, feature evidence, examples, and project
            articles. The index stays in your browser.
          </p>
          <label className={styles.label} htmlFor="site-search">
            Search confii.dev
          </label>
          <input
            id="site-search"
            className={styles.input}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try merge strategy, Vault, rollback..."
            autoComplete="off"
          />
          <p className={styles.status} role="status" aria-live="polite">
            {failed
              ? "Search is temporarily unavailable."
              : query && entries.length
                ? `${results.length} result${results.length === 1 ? "" : "s"}`
                : entries.length
                  ? "Ready to search."
                  : "Loading the index..."}
          </p>
          <div className={styles.results}>
            {results.map(({ entry }) => (
              <article key={entry.url}>
                <Heading as="h2">
                  <Link to={entry.url}>{entry.title}</Link>
                </Heading>
                <p>{entry.description}</p>
                <span>{entry.url}</span>
              </article>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
