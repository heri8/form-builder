import { api } from "@/lib/api";
import { LoginRequest, RegisterRequest, AuthResponse } from "@/types/auth";

export const authService = {
  login: async (data: LoginRequest) => {
    const response = await api.post<AuthResponse>("/auth/login", data);
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
    }
    return response.data;
  },
  register: async (data: RegisterRequest) => {
    const response = await api.post("/auth/register", data);
    return response.data;
  },
  logout: () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  },
  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },
};
