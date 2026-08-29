import { test as baseTest } from "@playwright/test";
import { authService } from "../services/auth";

type AuthFixtures = {
  auth: ReturnType<typeof authService>;
};

export const authTest = baseTest.extend<AuthFixtures>({
  auth: async ({ request }, use) => {
    await use(authService(request));
  },
});
