---
mot: REPORT
titre: "Report"
niveau: 1
voir_aussi: [SUMMARY, RESULT, FAIL]
docs:
  - titre: "Documentation Playwright"
    url: https://playwright.dev/docs/test-reporters
defis:
  - affirmation: "La CI peut archiver le bilan des tests."
    reponse: vrai
    explication: "On le consulte après l'exécution."
    phrase: "La CI peut l'archiver pour le consulter plus tard."
  - affirmation: "Relancer sans lire le message est la bonne façon d'enquêter."
    reponse: faux
    explication: "Le bilan dit ce qui a échoué."
    phrase: "Relancer les tests en échec sans lire le message."
---

## Définition

Un report, ou rapport, est **le bilan d'une exécution de tests** : réussites, échecs, durées. Il sert à trouver vite ce qui a cassé et pourquoi.

## Analogie

Le bulletin scolaire : d'un coup d'œil, on voit quoi retravailler.

## En pratique

```bash
npx playwright test --reporter=html   # produit le bilan HTML
npx playwright show-report            # l'ouvre dans le navigateur
```

## Pièges courants

- Relancer les tests en échec sans lire le message.
- Ne pas conserver le bilan produit par la CI.

## À retenir

- Lire le premier message d'erreur.
- La CI peut l'archiver pour le consulter plus tard.
