import axios from 'axios';

export const axiosInstance = axios.create({
  baseURL: 'https://mockapi.io',
  headers: {
    'Content-Type': 'application/json',
  },
});
