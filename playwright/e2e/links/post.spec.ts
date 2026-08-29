import { test, expect } from "../../support/fixtures";
import { getUserWithLink } from "../../support/factories/user";

test.describe("POST /api/links", () => {
  const user = getUserWithLink();
  let token: string;

  test.beforeEach(async ({ auth }) => {
    await auth.createUser(user);
    token = await auth.getToken(user);
  });

  test("Should shorten url", async ({ links }) => {
    const response = await links.createLink(user.link, token);
    const { data, message } = await response.json();
    expect(response.status()).toBe(201);
    expect(data).toHaveProperty("id");
    expect(data).toHaveProperty("original_url", user.link.original_url);
    expect(data).toHaveProperty("title", user.link.title);
    expect(data.short_code).toMatch(/^[A-Za-z0-9]{5}$/);
    expect(message).toBe("Link criado com sucesso");
  });

  test("Should not shorten when url is not informed", async ({ links }) => {
    const response = await links.createLink(
      { ...user.link, original_url: "" },
      token,
    );
    const { message } = await response.json();
    expect(response.status()).toBe(400);
    expect(message).toBe("O campo 'OriginalURL' é obrigatório");
  });

  test("Should not shorten when title is not informed", async ({ links }) => {
    const response = await links.createLink({ ...user.link, title: "" }, token);
    const { message } = await response.json();
    expect(response.status()).toBe(400);
    expect(message).toBe("O campo 'Title' é obrigatório");
  });

  test("Should not shorten when url is invlaid", async ({ links }) => {
    const response = await links.createLink(
      { ...user.link, original_url: "" },
      token,
    );
    const { message } = await response.json();
    expect(response.status()).toBe(400);
    expect(message).toBe("O campo 'OriginalURL' é obrigatório");
  });
});
