import { useEffect, useState } from "react";
import { searchRepos } from "../../services/githubApi";
import { RepositorieItem } from "../RepositorieItem/RepositorieItem";
import styles from "./RepositoriesList.module.scss";

interface Repositorie {
  id: number;
  name: string;
  stargazers_count: number;
  html_url: string;
}

interface Props {
  username?: string;
}

export function RepositoriesList({ username }: Props) {
  const [repos, setRepos] = useState<Repositorie[]>([]);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState<"name" | "stars">("name");
  const [order, setOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    if (!username) return;

    let active = true;

    const loadRepos = async () => {
      setLoading(true);

      try {
        const data = await searchRepos(username);

        if (active) {
          setRepos(data);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadRepos();

    return () => {
      active = false;
    };
  }, [username]);

  function getSortedRepos(): Repositorie[] {
    const sorted = [...repos];

    if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "stars") {
      sorted.sort((a, b) => a.stargazers_count - b.stargazers_count);
    }

    if (order === "desc") {
      sorted.reverse();
    }

    return sorted;
  }

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <div className={styles.sortBy}>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "name" | "stars")}
        >
          <option value="stars">Sort by stars</option>
          <option value="name">Sort by name</option>
        </select>

        <select
          value={order}
          onChange={(e) => setOrder(e.target.value as "asc" | "desc")}
        >
          <option value="desc">Order desc</option>
          <option value="asc">Order asc</option>
        </select>
      </div>

      <div className={styles.repositoriesContainer}>
        {repos.length > 0 ? (
          <>
            {getSortedRepos().map((repo) => (
              <RepositorieItem key={repo.id} repo={repo} />
            ))}
          </>
        ) : (
          <div>No repositories found.</div>
        )}
      </div>
    </>
  );
}
