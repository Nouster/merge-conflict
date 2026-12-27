import { test } from "@playwright/test";
import { checkSense } from "./sens-lecture-parcours";

test("#653 le sélecteur de sens aux croisements", async ({ page }) => {
  await checkSense(page);
});
