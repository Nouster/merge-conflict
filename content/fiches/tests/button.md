---
mot: BUTTON
titre: "Bouton"
niveau: 1
voir_aussi: [PRESS, FORM, LOCATOR, PAGE]
docs:
  - titre: "MDN – Élément button"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button
defis:
  - affirmation: "Une classe CSS est un repère fragile pour retrouver un bouton."
    reponse: vrai
    explication: "Elle change avec l'apparence."
    phrase: "Repérer le bouton par une classe CSS qui change au moindre relooking."
  - affirmation: "Dans un formulaire, un bouton sans attribut type ne fait rien."
    reponse: faux
    explication: "Il envoie le formulaire par défaut."
    phrase: "Oublier qu'un `button` sans `type` dans un formulaire l'envoie."
---

## Définition

Un bouton est **un élément sur lequel on clique pour déclencher une action**. Dans un test d'interface, on le retrouve par son rôle et par le texte que voit l'utilisateur.

## Analogie

La sonnette d'une porte : on appuie, quelque chose se passe.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('clic', async ({ page }) => {
  await page.setContent('<button onclick="this.textContent=\'Envoyé\'">Envoyer</button>');
  await page.getByRole('button', { name: 'Envoyer' }).click(); // rôle + nom visible
  await expect(page.getByRole('button')).toHaveText('Envoyé');
});
```

## Pièges courants

- Repérer le bouton par une classe CSS qui change au moindre relooking.
- Oublier qu'un `button` sans `type` dans un formulaire l'envoie.

## À retenir

- Viser le rôle et le nom visible.
- Un bouton de formulaire envoie par défaut.
