import { expect, test } from "@playwright/test";
import { fakeSupabase } from "./online-helpers";

// #346 Réglages · données en ligne sur téléphone : cibles ≥ 44 px, confirmation dans l'écran
test("téléphone : pseudo#tag et suppression avec confirmation", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  const server = await fakeSupabase(page);
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-online-handle")).toHaveText("ghost#4821");
  const del = page.getByRole("button", { name: "Supprimer mes données en ligne" });
  await del.scrollIntoViewIfNeeded();
  expect((await del.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await del.tap();
  const dialog = page.getByRole("alertdialog");
  const confirm = dialog.getByRole("button", { name: "Supprimer" });
  const box = (await confirm.boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(44);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  await confirm.tap();
  await expect(page.locator(".pf-online-handle")).toHaveText("—");
  expect(server.calls.at(-1)?.path).toBe("/rest/v1/rpc/delete_me");
});
