"use client";

import { useRouter } from "next/navigation";
import { message } from "antd";

import AuthServices from "@/services/AuthService";
import { sessionActions } from "@/redux/reducer/session";
import { useAppDispatch } from "@/redux/hooks";
import { handleResponse } from '@/config/helper';

const useAuthSubmit = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const login = async (data: {
    email: string;
    password: string;
  }) => {
    try {
      const res = await AuthServices.loginUser({
        email: data.email,
        password: data.password,
      });

      const response = handleResponse(res);
      if (!response) return;

      // console.log("API response:", res);

      dispatch(
        sessionActions.setSession({
          token: res.data.token,
          user: {
            userid: res.data.userId,
            email: res.data.email,
          },
        })
      );

      // optional for middleware
      document.cookie = `token=${res.data.token}; path=/`;
      router.push("/todos/dashboard");

      return response;

    } catch (err: any) {
      return handleResponse(err);
    }
  };


  const signup = async (data: {
    email: string;
    password: string;
  }) => {
    try {
      const res = await AuthServices.signupUser(data);

      const response = handleResponse(res);

      if (!response) return;

      dispatch(
        sessionActions.setSession({
          token: res.data.token,
          user: {
            userid: res.data.userId,
            email: res.data.email,
          },
        })
      );
      

      // optional for middleware
      document.cookie = `token=${res.data.token}; path=/`;
      router.push("/todos/dashboard");

      return response;

    } catch (err) {
      return handleResponse(err);
    }
  };

  return {
    login,
    signup
    
  };
};

export default useAuthSubmit;