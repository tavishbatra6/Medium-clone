import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { SignInParams, SignUpParams } from "@tavish_batra/blog-common";

import { BACKEND_URL } from "../config";

interface UserData {
  name: string;
  email: string;
}

interface AuthContextType {
  user: UserData | undefined;
  isLoggedIn: boolean;
  isLoading: boolean;
  authToken: string | null;
  signin: (userData: SignInParams) => Promise<void>;
  signup: (userData: SignUpParams) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [authToken, setAuthToken] = useState<string | null>(
    localStorage.getItem("auth-token")
  );
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserData | undefined>();

  const getUser = async (token: string) => {
    try {
      const response = await axios.get(`${BACKEND_URL}/user/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUser(response.data.user);
    } catch (error) {
      console.log("Error in fetching the user", error);
    } finally {
      setIsLoading(false);
    }
  };

  const signin = async (userData: SignInParams) => {
    try {
      setIsLoading(true);
      const response = await axios.post(`${BACKEND_URL}/user/signin`, userData);
      const token = response.data.auth_token;
      localStorage.setItem("auth-token", token);
      setAuthToken(token);
      await getUser(token);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: SignUpParams) => {
    try {
      setIsLoading(true);
      const response = await axios.post(`${BACKEND_URL}/user/signup`, userData);
      const token = response.data.auth_token;
      localStorage.setItem("auth-token", token);
      setAuthToken(token);
      await getUser(token);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setIsLoading(true);
    setAuthToken(null);
    setUser(undefined);
    localStorage.removeItem("auth-token");
    setIsLoading(false);
  };

  useEffect(() => {
    if (authToken) {
      getUser(authToken);
    } else {
      setIsLoading(false);
    }
  }, [authToken]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isLoggedIn: !!user,
        logout,
        signup,
        signin,
        authToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
