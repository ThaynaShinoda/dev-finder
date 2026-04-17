import { useParams } from "react-router-dom";
import { AsideProfile } from "../../components/AsideProfile/AsideProfile";
import styles from "./ProfilePage.module.scss";
import { RepositoriesList } from "../../components/RepositoriesList/RepositoriesList";

export function ProfilePage() {
  const { username } = useParams();

  return (
    <div className={styles.container}>
      <AsideProfile username={username} />
      <div className={styles.wrapper}>
        <h4 className={styles.title}>Repositories</h4>
        <div>
          <RepositoriesList username={username} />
        </div>
      </div>
    </div>
  );
}
