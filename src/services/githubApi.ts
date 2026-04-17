import axios from "axios";

const githubApi = axios.create({
  baseURL: "https://api.github.com",
});

//Buscar usuário
export async function searchUsers(username: string) {
  try {
    const response = await githubApi.get("/search/users", {
      params: {
        q: username,
        per_page: 8,
      },
    });

    return response.data.items;
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return [];
  }
}

//Buscar dado completos de um usuário específico(usado no AsideProfile)
export async function searchUser(username: string) {
  try {
    const response = await githubApi.get(`/users/${username}`);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return null;
  }
}

//Buscar repositório de uma usuário(usado em RepositoriesList)
export async function searchRepos(username: string) {
  try {
    const page = 1;
    const response = await githubApi.get(`/users/${username}/repos`, {
      params: {
        per_page: 100,
        page: page,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar repositórios:", error);
    return [];
  }
}

export default githubApi;
