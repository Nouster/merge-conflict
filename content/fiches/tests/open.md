---
mot: OPEN
titre: "Open (ouvrir)"
niveau: 1
voir_aussi: [CLOSE, PAGE, CLI]
docs:
  - titre: "Playwright – Codegen et ligne de commande"
    url: https://playwright.dev/docs/codegen
defis:
  - affirmation: "`playwright open` sert à explorer, pas à tester."
    reponse: vrai
    explication: "Aucune assertion n'est exécutée."
    phrase: "`playwright open` sert à explorer, pas à tester."
  - affirmation: "La commande `npx playwright open` exécute les tests."
    reponse: faux
    explication: "Elle ouvre seulement un navigateur."
    phrase: "Croire que cette commande exécute les tests : elle ne fait qu'ouvrir un navigateur."
---

## Définition

**Open** consiste à **ouvrir une ressource ou une page** avant de s'en servir. La commande `npx playwright open` affiche un site dans un navigateur piloté, pour l'explorer.

## Analogie

Ouvrir le capot avant d'examiner le moteur.

## En pratique

```bash
# ouvrir un site pour l'explorer
npx playwright open https://playwright.dev

# ouvrir le dernier rapport HTML
npx playwright show-report
```

## Pièges courants

- Croire que cette commande exécute les tests : elle ne fait qu'ouvrir un navigateur.
- Ouvrir une ressource sans prévoir sa fermeture.

## À retenir

- Ouvrir, utiliser, puis fermer.
- `playwright open` sert à explorer, pas à tester.
