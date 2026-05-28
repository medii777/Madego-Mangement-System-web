// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.marefiya.com' // Marefia  backend API URL
});

export default api;