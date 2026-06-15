import axios from "axios";

// Set VITE_API_URL in Frontend/.env to point at your backend.
// Falls back to the local backend for development.
export default axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5500/api",
});
