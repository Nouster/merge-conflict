import { test } from "@playwright/test";
import { checkSense } from "./sens-lecture-parcours";

test("#653 le sélecteur de sens aux croisements, au doigt", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await checkSense(page);
});
