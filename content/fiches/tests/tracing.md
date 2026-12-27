---
mot: TRACING
titre: "Traçage (tracing)"
niveau: 3
voir_aussi: [TRACE, LOG, METRICS, DEBUG]
docs:
  - titre: "Playwright – Tracing"
    url: https://playwright.dev/docs/api/class-tracing
defis:
  - affirmation: "Une trace aide à diagnostiquer un échec sans le relancer."
    reponse: vrai
    explication: "On rejoue les étapes."
    phrase: "Une trace permet de diagnostiquer sans relancer."
  - affirmation: "Une trace ne contient jamais de secrets."
    reponse: faux
    explication: "Elle peut capturer des jetons."
    phrase: "Publier une trace qui contient des mots de passe ou des jetons."
---

## Définition

Le traçage **enregistre le déroulé d'une exécution étape par étape**. Playwright en tire une archive rejouable ; en distribué, il suit une requête entre services.

## Analogie

La boîte noire d'un avion : on rejoue ce qui s'est passé après l'incident.

## En pratique

```javascript
import { test } from '@playwright/test';

test('parcours tracé', async ({ page, context }) => {
  await context.tracing.start({ screenshots: true, snapshots: true });
  await page.goto('/panier');
  // archive lisible avec : npx playwright show-trace trace.zip
  await context.tracing.stop({ path: 'trace.zip' });
});
```

## Pièges courants

- Tracer tous les tests en permanence et gonfler les artefacts de CI.
- Publier une trace qui contient des mots de passe ou des jetons.

## À retenir

- Une trace permet de diagnostiquer sans relancer.
- La conserver surtout pour les échecs.
