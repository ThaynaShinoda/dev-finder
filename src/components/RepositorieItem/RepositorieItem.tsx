import { StarIcon } from "@phosphor-icons/react";
import styles from "./RepositorieItem.module.scss";

interface Repositorie {
  id: number;
  name: string;
  stargazers_count: number;
  html_url: string;
}

export function RepositorieItem({ repo }: { repo: Repositorie }) {
  return (
    <div className={styles.itemContainer}>
      <p>{repo.name}</p>
      <div className={styles.starAndButton}>
        <div className={styles.starsContainer}>
          {repo.stargazers_count}
          <StarIcon weight="fill" size={24} />
        </div>
        <a href={repo.html_url} target="_blank" rel="noreferrer">
          <button>Visit</button>
        </a>
      </div>
    </div>
  );
}
