import axios from "axios";
import { getItem, KEY_ACCESS_TOKEN } from "./localStorageManager";

const axiosClient = axios.create({ baseURL: "http://localhost:5000/" });
axiosClient.interceptors.request.use(req => {
    const token = getItem(KEY_ACCESS_TOKEN);
    if (token) req.headers.Authorization = `Bearer ${token}`;
    return req;
});

export default axiosClient;