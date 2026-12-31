import { expect, test } from "@playwright/test";
import { loadGrid, open, ordered, stat, typeWord } from "./helpers";

// Inventaire des incohérences, lot a

test("le score ne descend jamais sous 0", async ({ page }) => {
  const g = loadGrid("git", 3);
  await open(page, g);
  const w = ordered(g)[0];
  await typeWord(page, g, w, "Z".repeat(w.answer.length));
  await page.keyboard.press("Enter");
  await expect.poll(() => stat(page, "erreurs")).toBe(1);
  await expect(page.locator(".hc-score strong")).toHaveText("0");
});

test("Stats : la grille du jour est dans l'historique et dans le gain", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    const d = new Date();
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    localStorage.setItem("merge-conflict:daily:v1", JSON.stringify({ [day]: { t: "rust", g: 1, pts: 2701, errors: 0, on: day, at: Date.now() } }));
  });
  await page.goto("./#/stats");
  await expect(page.locator(".st-plus")).toHaveText(/^\+2\s701$/);
  await page.getByRole("tab", { name: "Historique" }).click();
  await expect(page.locator(".st-hist .st-row")).toHaveText(/Daily · Rust.*grille du jour.*\+2\s701/);
  await page.reload();
  await expect(page.locator(".st-plus")).toHaveCount(0);
});
