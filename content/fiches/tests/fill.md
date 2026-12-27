---
mot: FILL
titre: "fill() de Playwright"
niveau: 2
voir_aussi: [PRESS, CLICK, LOCATOR, INPUT]
docs:
  - titre: "Playwright – Actions"
    url: https://playwright.dev/docs/input
defis:
  - affirmation: "`fill` attend automatiquement que le champ soit modifiable."
    reponse: vrai
    explication: "C'est l'auto-attente de Playwright."
    phrase: "Il attend automatiquement que le champ soit modifiable."
  - affirmation: "`fill` ajoute le texte à la suite de la valeur existante."
    reponse: faux
    explication: "Il la remplace."
    phrase: "Croire que le texte s'ajoute à la suite de l'ancienne valeur."
---

## Définition

`locator.fill()` **remplace d'un coup la valeur d'un champ** puis déclenche l'événement `input`. Il attend que le champ soit prêt, sans simuler les touches une à une.

## Analogie

Coller un texte dans une case au lieu de le taper lettre par lettre.

## En pratique

```javascript
import { test, expect } from '@playwright/test';

test('saisit un e-mail', async ({ page }) => {
  await page.setContent('<label>Email <input></label>');
  const champ = page.getByLabel('Email');
  await champ.fill('ada@exemple.fr'); // remplace tout le contenu
  await expect(champ).toHaveValue('ada@exemple.fr');
});
```

## Pièges courants

- Attendre des événements clavier par caractère : pour cela, utiliser `pressSequentially`.
- Croire que le texte s'ajoute à la suite de l'ancienne valeur.

## À retenir

- `fill` remplace la valeur.
- Il attend automatiquement que le champ soit modifiable.
