---
mot: ROLE
titre: Rôle ARIA
niveau: 2
voir_aussi: [LOCATOR, BUTTON, LABEL]
docs:
  - titre: Playwright – Locators
    url: https://playwright.dev/docs/locators
defis:
  - affirmation: "Cibler par rôle résiste mieux à un changement de style que cibler par classe CSS."
    reponse: vrai
    explication: "Le rôle ne dépend pas de la mise en forme."
    phrase: "Cibler par rôle résiste mieux à un changement de style que cibler par classe CSS."
  - affirmation: "Donner un rôle à une `div` suffit à la rendre utilisable au clavier."
    reponse: faux
    explication: "Le comportement clavier reste à écrire."
    phrase: "Ajouter un rôle à une `div` sans gérer le clavier."
---

## Définition

Le rôle dit **à quoi sert un élément** pour l'accessibilité : bouton, lien, titre. Cibler par rôle rend le test proche de l'usage réel et résistant aux changements de CSS.

## Analogie

Demander « le guichetier » plutôt que « la personne au pull bleu ».

## En pratique

```javascript
const { test } = require('@playwright/test');

test('valide le formulaire', async ({ page }) => {
  await page.setContent('<button>Valider</button>');
  await page.getByRole('button', { name: 'Valider' }).click(); // par rôle et nom
});
```

## Pièges courants

- Cibler par classe CSS, qui change au moindre restylage.
- Ajouter un rôle à une `div` sans gérer le clavier.

## À retenir

- Cibler par rôle résiste mieux à un changement de style que cibler par classe CSS.
- Préférer les éléments HTML natifs.
