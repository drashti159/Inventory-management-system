import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/inventory-backend",
  withCredentials: true
});

export default api;
