import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api", // Mude para o IP local se der erro de CORS no navegador
});

export default api;
