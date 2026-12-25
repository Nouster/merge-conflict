import { test } from "@playwright/test";
import { checkCodeClue } from "./code-clue-helpers";

test("#555 l'indice en code tient dans la barre à 360 px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await checkCodeClue(page);
});
