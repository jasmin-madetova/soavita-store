import axios from "axios";

export const api = axios.create({
    baseURL: "https://6b09b23c6a4ecd58b007db08.mockapi.io",
    timeout: 15000,
    headers: { Accept: "application/json" },
});
