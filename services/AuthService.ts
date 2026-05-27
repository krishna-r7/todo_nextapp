import requests from "./httpService";
import type { LoginResponse } from "@/types/auth";

const AuthServices = {
  loginUser: (data: {email: string; password: string;  }) =>
    requests.post<LoginResponse>("/auth/login", data),

  signupUser: (data: {email: string; password: string;  }) =>
    requests.post<LoginResponse>("/auth/signup", data),


};

export default AuthServices;