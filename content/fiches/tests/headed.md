---
mot: HEADED
titre: "Mode headed"
niveau: 3
voir_aussi: [BROWSER, DEBUG, HEADLESS]
docs:
  - titre: "Playwright – Running tests"
    url: https://playwright.dev/docs/running-tests
defis:
  - affirmation: "Sans option, Playwright exécute les tests sans ouvrir de fenêtre."
    reponse: vrai
    explication: "C'est le mode par défaut."
    phrase: "Le mode par défaut de Playwright est sans interface."
  - affirmation: "Un test réussi en mode headed réussit forcément sans interface."
    reponse: faux
    explication: "Le rendu et le rythme peuvent différer."
    phrase: "Croire qu'un test vert en mode headed le sera forcément sans interface."
---

## Définition

En mode **headed**, le navigateur piloté par le test **ouvre une vraie fenêtre**. On s'en sert pour observer et déboguer ; en CI, on garde le mode sans interface.

## Analogie

Cuisiner devant les clients : même recette, mais on voit chaque geste.

## En pratique

```bash
# Fenêtre visible
npx playwright test --headed

# Un seul navigateur, un seul test à la fois
npx playwright test --headed --project=chromium --workers=1

# Pas à pas avec l'inspecteur
npx playwright test --debug
```

## Pièges courants

- Lancer en mode headed sur un serveur CI sans affichage.
- Croire qu'un test vert en mode headed le sera forcément sans interface.

## À retenir

- Headed = fenêtre visible, pour comprendre.
- Le mode par défaut de Playwright est sans interface.
