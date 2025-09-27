import axios from "axios";
import { getItem, KEY_ACCESS_TOKEN } from "./localStorageManager";

const axiosClient = axios.create({ baseURL: "https://bookswap-y7ch.onrender.com/" });
axiosClient.interceptors.request.use(req => {
    const token = getItem(KEY_ACCESS_TOKEN);
    if (token) req.headers.Authorization = `Bearer ${token}`;
    return req;
});

export default axiosClient;