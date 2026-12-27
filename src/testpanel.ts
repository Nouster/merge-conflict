// #544 L'interface du mode test : la carte des Réglages et la barre en partie. Site develop seulement.
import { h } from "./dom";
import type { Game } from "./game";
import { GRADES, showPromotion } from "./grades";
import { testIncident } from "./hotfix";
import { resetTestExams } from "./storage";
import { loadOnboarding, saveOnboarding } from "./onboarding";
import { WON } from "./setupcore";
import { showWonWorld } from "./wonscreen";
import { setTestFlag, setTestGrade, testFlag, testGrade, type TestFlag } from "./testmode";

const TOGGLES: [TestFlag, string, string][] = [
  ["unlock-all", "Tout débloquer", "Niveaux, fiches, Hotfix et puces du Setup"],
  ["infinite-points", "Points à volonté", "Pour les achats du Setup, à part de ton vrai Setup"],
  ["infinite-tokens", "Debugs à volonté", "Les aides ne coûtent rien"],
  ["game-tools", "Outils en partie", "Boutons pour résoudre un mot, le merge ou la grille"],
];

export function testRows(toggle: (label: string, hint: string, get: () => boolean, set: (on: boolean) => void) => HTMLElement): HTMLElement[] {
  const grade = h(
    "select",
    { "aria-label": "Grade imposé" },
    h("option", { value: "" }, "Grade réel"),
    ...GRADES.map((g, i) => h("option", { value: String(i) }, g.name)),
  ) as HTMLSelectElement;
  grade.value = String(testGrade() ?? "");
  grade.addEventListener("change", () => {
    setTestGrade(grade.value === "" ? null : Number(grade.value));
    resetTestExams();
    saveOnboarding({ met: loadOnboarding().met.filter((id) => !id.startsWith("test-exam:")) });
  });
  const button = (label: string, run: () => void) => h("button", { type: "button", class: "btn", onclick: run }, label);
  return [
    ...TOGGLES.map(([f, label, hint]) => toggle(label, hint, () => testFlag(f), (on) => setTestFlag(f, on))),
    h("div", { class: "pf-set" }, h("div", {}, "Grade", h("small", {}, "Jamais enregistré dans ta progression")), grade),
    button("Rejouer la promotion", () => {
      const i = Math.max(1, testGrade() ?? 1);
      showPromotion(GRADES[i - 1], GRADES[i], "Rejouée depuis le mode test");
    }),
    // Le dernier univers gagné avec le grade choisi, sinon le premier
    button("Rejouer l'univers débloqué", () => showWonWorld(WON.filter((u) => u.grade <= (testGrade() ?? 0)).at(-1)?.grade ?? WON[0].grade, () => {})),
    button("Lancer un Hotfix", () => {
      const n = testIncident();
      if (n !== null) location.hash = `#/hotfix/${n}`;
    }),
  ];
}

/** Barre flottante en partie, si « Outils en partie » est allumé. Elle part avec l'écran. */
export function testGameBar(game: Game, root: HTMLElement, hotfix = false) {
  if (!testFlag("game-tools")) return;
  const button = (label: string, run: () => void) => h("button", { type: "button", class: "btn", onclick: run }, label);
  // Repliée par défaut pour ne pas cacher la grille
  root.append(
    h(
      "details",
      { class: "testbar" },
      h("summary", { "aria-label": "Outils de test" }, "test"),
      button("+1 mot", () => game.testSolveWord()),
      hotfix ? null : button("Merge", () => game.testMerge()),
      button("Finir", () => game.testFinish()),
    ),
  );
}
