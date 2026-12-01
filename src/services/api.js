// API pública: https://disneyapi.dev (solo GET, sin autenticación)
const BASE = "https://api.disneyapi.dev";

export const urls = {
  characters: ({ name = "", page = 1, pageSize = 24 } = {}) => {
    const params = new URLSearchParams({ page, pageSize });
    if (name) params.set("name", name);
    return `${BASE}/character?${params}`;
  },
  character: (id) => `${BASE}/character/${id}`,
};
