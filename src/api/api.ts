import axios from "axios";

export const api = axios.create({
    baseURL: "https://fake-store-api.mock.beeceptor.com/api/products",
    timeout: 15000,
    headers: { Accept: "application/json" },
});
