import { test, expect } from "../../support/fixtures";
import { getUser } from "../../support/factories/user";

test.describe("POST /auth/register", () => {
  test("Should sign in new user", async ({ auth }) => {
    const user = getUser();
    const response = await auth.createUser(user);

    const responseBody = await response.json();

    expect(response.status()).toBe(201);
    expect(responseBody).toHaveProperty(
      "message",
      "Usuário cadastrado com sucesso!",
    );
    expect(responseBody.user).toHaveProperty("id");
    expect(responseBody.user).toHaveProperty("name", user.name);
    expect(responseBody.user).toHaveProperty("email", user.email);
    expect(responseBody.user).not.toHaveProperty("password");
  });

  test("Should not sign in duplicate email", async ({ auth }) => {
    const user = getUser();

    const preCondition = await auth.createUser(user);
    const response = await auth.createUser(user);

    const responseBody = await response.json();
    expect(preCondition.status()).toBe(201);
    expect(response.status()).toBe(400);
    expect(responseBody).toHaveProperty(
      "message",
      "Este e-mail já está em uso. Por favor, tente outro.",
    );
  });

  test("Should not sign in empty name", async ({ auth }) => {
    const user = {
      name: ``,
      email: "invaliname@gmail.com",
      password: "pwd123",
    };

    const response = await auth.createUser(user);

    const responseBody = await response.json();
    expect(response.status()).toBe(400);
    expect(responseBody).toHaveProperty(
      "message",
      "O campo 'Name' é obrigatório",
    );
  });

  test("Should not sign in empty email", async ({ auth }) => {
    const user = {
      name: `usuario`,
      email: "",
      password: "pwd123",
    };

    const response = await auth.createUser(user);

    const responseBody = await response.json();
    expect(response.status()).toBe(400);
    expect(responseBody).toHaveProperty(
      "message",
      "O campo 'Email' é obrigatório",
    );
  });

  test("Should not sign in empty password", async ({ auth }) => {
    const user = {
      name: `invalid password`,
      email: "password@gmail.com",
      password: "",
    };

    const response = await auth.createUser(user);

    const responseBody = await response.json();
    expect(response.status()).toBe(400);
    expect(responseBody).toHaveProperty(
      "message",
      "O campo 'Password' é obrigatório",
    );
  });

  test("Should not sign in invalid email", async ({ auth }) => {
    const user = {
      name: `Invalid email`,
      email: "invalidemail.com",
      password: "pwd123",
    };

    const response = await auth.createUser(user);

    const responseBody = await response.json();
    expect(response.status()).toBe(400);
    expect(responseBody).toHaveProperty(
      "message",
      "O campo 'Email' deve ser um email válido",
    );
  });
});
