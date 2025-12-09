import { api } from "../api/client";

const normalize = (list = []) =>
  list.map(x => ({
    id:        x.id,
    author:    x.owner?.username || "Unknown",
    title:     x.title,
    desc:      x.desc,
    weeks:     x.duration,
    createdAt: x.create_time,
    joined:    Boolean(x.joined),
    isPrivate: x.is_private,
  }));

export const listItems = async () => {
  const data = await api.get("/challenges/");
  return normalize(Array.isArray(data) ? data : []);
};

export const joinItem = (id) => api.post("/participants/", { challenge_id: id });
