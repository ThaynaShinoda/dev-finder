import { XIcon } from "@phosphor-icons/react";
import styles from "./SearchInput.module.scss";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchUsers } from "../../services/githubApi";
import NotFound from "../../assets/not_found.svg?react";

interface User {
  id: number;
  login: string;
  avatar_url: string;
}

export function SearchInput() {
  const [username, setUsername] = useState("");
  const [suggestions, setSuggestions] = useState<User[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigate = useNavigate();

  // Limpar timer quando o componente é desmontado
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  async function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setUsername(value);

    // Limpar timer anterior se existir
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (!value.trim()) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    // Criar novo timer: espera 500ms antes de fazer a requisição
    debounceTimer.current = setTimeout(async () => {
      setLoading(true);
      try {
        const users = await searchUsers(value);
        const filtered = users.sort((a: User, b: User) => {
          const aStarts = a.login.toLowerCase().startsWith(value.toLowerCase());
          const bStarts = b.login.toLowerCase().startsWith(value.toLowerCase());

          if (aStarts && !bStarts) return -1;
          if (!aStarts && bStarts) return 1;

          return a.login.localeCompare(b.login);
        });

        setSuggestions(filtered);
        setShowDropdown(true);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 500); // 500ms de espera
  }

  function handleUserClick(userlogin: string) {
    setUsername(userlogin); //Preenche input com o nome clicado
    setSuggestions([]); //Limpa a lista
    setShowDropdown(false); //Fecha o dropdown

    navigate(`/user/${userlogin}`); // Redireciona para o perfil do usuário
  }

  function handleClear() {
    setUsername("");
    setSuggestions([]);
    setShowDropdown(false);
  }

  return (
    <div className={styles.searchWrapper}>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={handleInputChange}
        />
        {username.length > 0 && (
          <div className={styles.cancelButton} onClick={handleClear}>
            <XIcon size={24} />
          </div>
        )}
      </div>

      {showDropdown && suggestions.length > 0 && (
        <div className={styles.dropdown}>
          {loading ? (
            <div>Carregando...</div>
          ) : (
            <ul className={styles.suggestionsList}>
              {suggestions.map((user) => (
                <li
                  key={user.id}
                  className={styles.suggestionItem}
                  onClick={() => handleUserClick(user.login)}
                >
                  <img src={user.avatar_url} alt={user.login} />
                  <span>{user.login}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {showDropdown && suggestions.length === 0 && !loading && <NotFound />}
    </div>
  );
}
