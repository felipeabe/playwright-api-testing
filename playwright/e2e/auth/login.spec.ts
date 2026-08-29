import { test, expect } from "../../support/fixtures";
import { getUser } from "../../support/factories/user";

test.describe("POST /auth/login", () => {
  test("Should login with success", async ({ auth }) => {
    const user = getUser();
    const respCreate = await auth.createUser(user);
    expect(respCreate.status()).toBe(201);
    const response = await auth.login(user);
    const body = await response.json();
    expect(response.status()).toBe(200);
    expect(body).toHaveProperty("message", "Login realizado com sucesso");
    expect(body.data).toHaveProperty("token");
    expect(body.data.user).toHaveProperty("id");
    expect(body.data.user).toHaveProperty("name", user.name);
    expect(body.data.user).toHaveProperty("id");
    expect(body.data.user).not.toHaveProperty("password", user.password);
  });

  test("Should not login with invalid credentials", async ({ auth }) => {
    const user = getUser();
    const respCreate = await auth.createUser(user);
    expect(respCreate.status()).toBe(201);
    const response = await auth.login({
      ...user,
      password: "Invalid password",
    });
    const body = await response.json();
    expect(response.status()).toBe(401);
    expect(body).toHaveProperty("message", "Credenciais inválidas");
  });

  test("Should not login with invalid email", async ({ auth }) => {
    const user = {
      email: "404@notfound.com",
      password: "psw123",
    };

    const response = await auth.login(user);
    const body = await response.json();
    expect(response.status()).toBe(401);
    expect(body).toHaveProperty("message", "Credenciais inválidas");
  });

  test("Should not login with invalid password", async ({ auth }) => {
    const user = {
      email: "404@notfound.com",
      password: "psw123",
    };

    const response = await auth.login(user);
    const body = await response.json();
    expect(response.status()).toBe(401);
    expect(body).toHaveProperty("message", "Credenciais inválidas");
  });
  test("Should not login without email", async ({ auth }) => {
    const user = {
      email: "",
      password: "psw123",
    };

    const response = await auth.login(user);
    const body = await response.json();
    expect(response.status()).toBe(400);
    expect(body).toHaveProperty("message", "O campo 'Email' é obrigatório");
  });

  test("Should not login without password", async ({ auth }) => {
    const user = {
      email: "email@email.com",
      password: "",
    };
    const response = await auth.login(user);
    const body = await response.json();
    expect(response.status()).toBe(400);
    expect(body).toHaveProperty("message", "O campo 'Password' é obrigatório");
  });
});
