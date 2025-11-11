import { api } from "../api/client";

const normalize = (list = []) =>
  list.map(x => ({
    id:        x.id,
    author:    x.author,
    title:     x.title,
    desc:      x.desc,
    weeks:     x.weeks,
    createdAt: x.createdAt,
    joined:    Boolean(x.joined),
  }));

export const listItems = async () => {
  const data = await api.get("/items");
  return normalize(Array.isArray(data) ? data : []);
};

export const joinItem = (id) => api.post("/joins", { itemId: id });