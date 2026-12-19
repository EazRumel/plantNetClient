import axios from "axios";
import { useEffect } from "react";
import useAuth from "./useAuth";
import { useNavigate } from "react-router-dom";
import { getAccessToken } from "../api/tokenStore";


const axiosSecure = axios.create({
  baseURL: "https://project-plant-server.vercel.app",
});

// attaches the token to every request
axiosSecure.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.authorization = `Bearer ${token}`;
  return config;
});

const userAxiosSecure = () => {
  const { logOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const id = axiosSecure.interceptors.response.use(
      (res) => res,
      async (error) => {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
          await logOut();
          navigate("/login");
        }
        return Promise.reject(error);
      }
    );
    return () => axiosSecure.interceptors.response.eject(id);
  }, [logOut, navigate]);

  return axiosSecure;
};

export default userAxiosSecure;