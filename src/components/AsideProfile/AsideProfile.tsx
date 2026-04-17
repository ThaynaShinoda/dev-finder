import { MapPinIcon, UsersThreeIcon } from "@phosphor-icons/react";
import DevFinderLogo from "../../assets/devfinder-logo.svg?react";
import styles from "./AsideProfile.module.scss";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchUser } from "../../services/githubApi";

interface User {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  location: string;
  followers: number;
  following: number;
}

interface Props {
  username?: string;
}

export function AsideProfile({ username }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!username) return;

    let active = true;

    const loadUser = async () => {
      setLoading(true);

      try {
        const data = await searchUser(username);

        if (active) {
          setUser(data);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadUser();

    return () => {
      active = false;
    };
  }, [username]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found.</div>;

  return (
    <aside className={styles.asideProfileContainer}>
      <Link to="/">
        <DevFinderLogo
          style={{ width: "259px", height: "77px", flexShrink: "0" }}
        />
      </Link>
      <img src={user.avatar_url} alt={user.name} />

      <div className={styles.nameContainer}>
        <h4>{user.name}</h4>
        <p>{user.login}</p>
      </div>

      <p>{user.bio}</p>

      <div className={styles.location}>
        <MapPinIcon size={24} />
        <p>{user.location ? user.location : "No location provided"}</p>
      </div>

      <div className={styles.followContainer}>
        <UsersThreeIcon size={24} />
        <div>
          <span>{user.followers}</span> follower
        </div>
        <div>
          <span>{user.following}</span> following
        </div>
      </div>
    </aside>
  );
}
