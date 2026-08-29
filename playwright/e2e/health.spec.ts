import { test, expect } from "@playwright/test";

test("deve verificar se a api está online", async ({ request }) => {
  const response = await request.get("http://localhost:3334/health");
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.service).toBe("shortbeyond-api");
  expect(body.status).toBe("healthy");
});

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});
