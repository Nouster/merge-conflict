import { test } from "@playwright/test";
import { pointsInStats } from "./points-helpers";

test.use({ viewport: { width: 360, height: 740 } });
pointsInStats();
