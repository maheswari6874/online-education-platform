import axios from "axios";

// Backend base URL
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add token to requests if exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
