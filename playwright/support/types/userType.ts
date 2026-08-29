export type User = {
  name: string;
  email: string;
  password: string;
};

export type LoginCredentials = Pick<User, "email" | "password">;
