import axios from 'axios';
import toast from "react-hot-toast";

import { USER_STORE_PERSIST } from '../const';
import { BASE_URL } from '../const/env.const';
import { getToken, removeToken } from '../helper';

const AxiosInstances = axios.create({
  baseURL: BASE_URL,
});

// Request interceptor to attach token
AxiosInstances.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
AxiosInstances.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.success === 'false') {
      const message = error.response.data.message;
      message ? toast.error(message) : toast.error("Something went wrong");

      if (error.response.status === 401) {
        removeToken();
        sessionStorage.removeItem(USER_STORE_PERSIST);
        window.location.href = "/signin";
      }
    } else {
      toast.error("Something went wrong again");
    }
    throw error;
  }
);

export default AxiosInstances;