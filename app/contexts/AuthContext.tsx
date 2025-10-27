import createContextHook from "@nkzw/create-context-hook";
import { useState, useEffect, useCallback, useMemo } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface User {
  id: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
}

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem("authToken").then((savedToken) => {
      if (savedToken) {
        setToken(savedToken);
      }
      setIsLoading(false);
    });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const client = await import("@/lib/trpc").then((m) => m.trpcClient);
      const response = await client.auth.login.mutate({ email, password });
      setToken(response.token);
      setUser(response.user);
      await AsyncStorage.setItem("authToken", response.token);
      return response;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }, []);

  const register = useCallback(async (
    email: string,
    password: string,
    fullName: string,
    phoneNumber?: string
  ) => {
    try {
      const client = await import("@/lib/trpc").then((m) => m.trpcClient);
      const response = await client.auth.register.mutate({
        email,
        password,
        fullName,
        phoneNumber,
      });
      setToken(response.token);
      setUser(response.user);
      await AsyncStorage.setItem("authToken", response.token);
      return response;
    } catch (error) {
      console.error("Register error:", error);
      throw error;
    }
  }, []);

  const loginWithGoogle = useCallback(async (
    idToken: string,
    email: string,
    fullName: string
  ) => {
    try {
      const client = await import("@/lib/trpc").then((m) => m.trpcClient);
      const response = await client.auth.google.mutate({
        idToken,
        email,
        fullName,
      });
      setToken(response.token);
      setUser(response.user);
      await AsyncStorage.setItem("authToken", response.token);
      return response;
    } catch (error) {
      console.error("Google login error:", error);
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    setToken(null);
    setUser(null);
    await AsyncStorage.removeItem("authToken");
  }, []);

  return useMemo(() => ({
    user,
    token,
    isLoading,
    isAuthenticated: !!token,
    login,
    register,
    loginWithGoogle,
    logout,
  }), [user, token, isLoading, login, register, loginWithGoogle, logout]);
});
