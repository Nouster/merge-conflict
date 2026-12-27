---
mot: POLLING
titre: Polling
niveau: 2
voir_aussi: [POLL, TIMEOUT, SLEEP, WAIT]
docs:
  - titre: Playwright – Assertions
    url: https://playwright.dev/docs/test-assertions
defis:
  - affirmation: "La boucle s'arrête dès que la condition est vraie."
    reponse: vrai
    explication: "Contrairement à une pause fixe, on n'attend pas inutilement."
    phrase: "La boucle s'arrête dès que la condition est vraie."
  - affirmation: "Une longue pause fixe est aussi fiable et rapide qu'une vérification en boucle."
    reponse: faux
    explication: "Elle est lente et reste fragile."
    phrase: "Remplacer la boucle par une longue pause fixe : lente et pourtant fragile."
---

## Définition

Le **polling** consiste à **interroger un état à intervalles réguliers jusqu'à obtenir le résultat attendu**, avec un délai maximum. Il sert quand aucune notification ne prévient de la fin d'un traitement.

## Analogie

Aller voir la boîte aux lettres toutes les heures, faute de sonnette du facteur.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('le traitement se termine', async ({ request }) => {
  await expect.poll(async () => {
    const reponse = await request.get('/api/tache/1');
    return (await reponse.json()).etat;
  }, { timeout: 10000, intervals: [500] }).toBe('FINI');
});
```

## Pièges courants

- Remplacer la boucle par une longue pause fixe : lente et pourtant fragile.
- Interroger sans délai maximum : le test peut ne jamais finir.

## À retenir

- Vérifier en boucle, avec un intervalle et un délai maximum.
- La boucle s'arrête dès que la condition est vraie.
