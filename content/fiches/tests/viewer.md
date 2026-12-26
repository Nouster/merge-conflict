---
mot: VIEWER
titre: "Trace Viewer"
niveau: 2
voir_aussi: [TRACE, DEBUG, SCREENSHOT, CODEGEN]
docs:
  - titre: "Playwright – Trace viewer"
    url: https://playwright.dev/docs/trace-viewer
defis:
  - affirmation: "La trace permet d'analyser un échec sans le reproduire sur sa machine."
    reponse: vrai
    explication: "Tout est enregistré dans l'archive."
    phrase: "La trace rejoue l'échec après coup."
  - affirmation: "Une trace ne contient jamais de données sensibles."
    reponse: faux
    explication: "Elle garde des instantanés et des échanges réseau."
    phrase: "Partager une trace sans voir qu'elle peut contenir des données sensibles."
---

## Définition

Le Trace **Viewer** de Playwright **rejoue un test enregistré** : actions, instantanés du DOM, réseau et console, étape par étape. Il sert surtout à comprendre un échec survenu en CI.

## Analogie

La boîte noire d'un avion : on revit le vol après coup, instant par instant.

## En pratique

```bash
npx playwright test --trace on      # enregistrer une trace
npx playwright show-trace trace.zip # l'ouvrir dans le Trace Viewer
```

## Pièges courants

- Enregistrer une trace pour chaque test en CI : c'est coûteux.
- Partager une trace sans voir qu'elle peut contenir des données sensibles.

## À retenir

- La trace rejoue l'échec après coup.
- `on-first-retry` limite le coût en CI.
