---
mot: STABLE
titre: Test stable
niveau: 2
voir_aussi: [UNSTABLE, ISOLATION, TIMEOUT]
docs:
  - titre: "Playwright – Actionability"
    url: https://playwright.dev/docs/actionability
defis:
  - affirmation: "Figer l'heure et le hasard rend un test plus stable."
    reponse: vrai
    explication: "On retire les sources de variation."
    phrase: "On fige l'heure et le hasard."
  - affirmation: "Un test stable peut changer de verdict sans changement du code."
    reponse: faux
    explication: "C'est un test flaky."
    phrase: "Même code, même verdict."
---

## Définition

Un test **stable** donne **le même verdict à chaque exécution** tant que le code ne change pas. Il contrôle ce qui varie : heure, hasard, réseau, ordre et état partagé.

## Analogie

Une balance fiable : le même objet affiche toujours le même poids.

## En pratique

```javascript
test('le total du jour', () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date('2026-03-01T12:00:00Z')); // date figée
  expect(new Date().getUTCDate()).toBe(1);
  jest.useRealTimers();
});
```

## Pièges courants

- Relancer jusqu'au vert au lieu de chercher la cause.
- Remplacer une attente sur condition par une pause fixe.

## À retenir

- Même code, même verdict.
- On fige l'heure et le hasard.
