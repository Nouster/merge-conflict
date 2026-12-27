---
mot: TRACE
titre: "Trace"
niveau: 1
voir_aussi: [DEBUG, LOG, STACK]
docs:
  - titre: "Documentation Playwright"
    url: https://playwright.dev/docs/trace-viewer
defis:
  - affirmation: "`on-first-retry` est un réglage courant en CI."
    reponse: vrai
    explication: "La trace n'est prise qu'à la première relance."
    phrase: "`on-first-retry` est un réglage courant en CI."
  - affirmation: "Une trace Playwright et une stack trace sont la même chose."
    reponse: faux
    explication: "La stack trace liste seulement des appels."
    phrase: "La confondre avec la stack trace, qui liste les appels au moment d'une erreur."
---

## Définition

Une trace Playwright est **l'enregistrement détaillé d'un test** : actions, instantanés du DOM, réseau. On la relit après un échec, sans devoir le reproduire.

## Analogie

La boîte noire d'un avion : on rejoue ce qui s'est passé.

## En pratique

```bash
npx playwright test --trace on           # enregistre
npx playwright show-trace trace.zip      # rejoue l'enregistrement
```

## Pièges courants

- L'activer partout en permanence : les exécutions ralentissent.
- La confondre avec la stack trace, qui liste les appels au moment d'une erreur.

## À retenir

- Elle permet d'enquêter après coup.
- `on-first-retry` est un réglage courant en CI.
