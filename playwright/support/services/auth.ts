import { LoginCredentials, User } from "../types/userType";
import { APIRequestContext } from "@playwright/test";

export const authService = (request: APIRequestContext) => {
  const createUser = async (user: User) => {
    return await request.post("/api/auth/register", {
      data: user,
    });
  };
  const login = async (user: LoginCredentials) => {
    return await request.post("/api/auth/login", {
      data: {
        email: user.email,
        password: user.password,
      },
    });
  };

  const getToken = async (user: LoginCredentials) => {
    const response = await login(user);
    const body = await response.json();
    return body.data.token;
  };

  return {
    login,
    createUser,
    getToken,
  };
};
