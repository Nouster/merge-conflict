import { test } from "@playwright/test";
import { playAndResume, startsWithLetters } from "./trous-helpers";

test("#652 quelques lettres sont déjà posées au téléphone, à chaque niveau", ({ page }) => startsWithLetters(page));
test("#652 une lettre de départ reste au téléphone, ne casse pas le combo et revient après une reprise", ({ page }) => playAndResume(page));
