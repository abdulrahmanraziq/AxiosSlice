import axios from "axios";
import toast from "react-hot-toast";

declare module "axios" {
  export interface AxiosRequestConfig {
    authenticate?: boolean;
  }
}


const AxiosService = axios.create({
  baseURL: "http://localhost:8000/",
  headers: {
    "Content-Type": "application/json",
  },
});

AxiosService.interceptors.request.use(
  (config) => {
    let token = sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

AxiosService.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const { response } = error;
    if (response.status === 401) {
      toast.error("Token Expired");
      window.location.assign("/login");
    } else {
      throw response.data;
    }
  }
);

export default AxiosService;
