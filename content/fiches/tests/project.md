---
mot: PROJECT
titre: "Projet Playwright"
niveau: 2
voir_aussi: [BROWSER, CONFIG, SETUP, VIEWPORT]
docs:
  - titre: "Playwright – Projects"
    url: https://playwright.dev/docs/test-projects
defis:
  - affirmation: "L'option `--project` permet de ne lancer qu'une configuration."
    reponse: vrai
    explication: "Pratique pour déboguer sur un seul navigateur."
    phrase: "`--project=nom` n'en lance qu'un."
  - affirmation: "Il faut un fichier de test par navigateur."
    reponse: faux
    explication: "Les projets rejouent les mêmes fichiers."
    phrase: "Dupliquer les fichiers de test pour chaque navigateur."
---

## Définition

Un **project** Playwright est **un groupe de tests lancé avec une même configuration** : navigateur, appareil, options. La même suite peut ainsi tourner sur plusieurs cibles.

## Analogie

La même pièce jouée dans trois salles : le texte ne change pas, le décor oui.

## En pratique

```javascript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 5'] } }, // même suite, autre écran
  ],
});
```

## Pièges courants

- Dupliquer les fichiers de test pour chaque navigateur.
- Oublier que chaque projet ajoute une exécution de ses tests.

## À retenir

- Un projet = un nom et une configuration.
- `--project=nom` n'en lance qu'un.
