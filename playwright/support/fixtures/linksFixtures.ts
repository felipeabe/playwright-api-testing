import { test as baseTest } from "@playwright/test";
import { linksService } from "../services/links";

type LinksFixtures = {
  links: ReturnType<typeof linksService>;
};

export const linksTest = baseTest.extend<LinksFixtures>({
  links: async ({ request }, use) => {
    await use(linksService(request));
  },
});
