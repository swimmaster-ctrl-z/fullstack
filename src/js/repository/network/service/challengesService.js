import { apiGet, apiPost } from "../api/client";

export const listItems = () => apiGet("/items");
export const joinItem  = (itemId) => apiPost("/joins", { itemId });