import { mergeTests } from "@playwright/test";
import { authTest } from "./authFixtures";
import { linksTest } from "./linksFixtures";

export const test = mergeTests(authTest, linksTest);
export { expect } from "@playwright/test";
