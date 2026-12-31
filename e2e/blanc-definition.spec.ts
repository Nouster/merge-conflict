import { test } from "@playwright/test";
import { fillingBlank } from "./blanc-definition-helpers";

test("le trou se remplit lettre par lettre, puis passe au vert", async ({ page }) => fillingBlank(page));
