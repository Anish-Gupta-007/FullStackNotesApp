import axios from "axios";

const instence = axios.create({
  baseURL: "https://fullstacknotesapp.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export const get = (url, params) => instence.get(url, { params });
export const post = (url, data) => instence.post(url, data);
export const put = (url, data) => instence.put(url, data);
export const dele = (url) => instence.delete(url);
