---
mot: LABEL
titre: "Label"
niveau: 1
voir_aussi: [FORM, LOCATOR, INPUT, BUTTON]
docs:
  - titre: "MDN – Élément label"
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label
defis:
  - affirmation: "Un texte simplement posé à côté d'un champ n'est pas forcément relié à lui."
    reponse: vrai
    explication: "Il faut l'attribut for ou placer le champ dans le label."
    phrase: "Croire qu'un texte placé à côté d'un champ suffit : sans `for` ou imbrication, il n'est pas relié."
  - affirmation: "Le texte grisé d'un champ reste affiché pendant qu'on écrit."
    reponse: faux
    explication: "Il disparaît dès qu'on saisit quelque chose."
    phrase: "Confondre le label et le texte grisé dans le champ (placeholder), qui disparaît à la saisie."
---

## Définition

Un label est le texte qui **nomme un champ de formulaire**. Relié au champ, il aide les lecteurs d'écran et permet à un test de retrouver le champ comme le ferait une personne.

## Analogie

L'étiquette collée sur un tiroir : on sait ce qu'il contient sans l'ouvrir.

## En pratique

```javascript
const { test, expect } = require('@playwright/test');

test('saisie par le label', async ({ page }) => {
  await page.setContent('<label for="m">Adresse</label><input id="m">');
  await page.getByLabel('Adresse').fill('ada@exemple.fr'); // le label désigne le champ
  await expect(page.locator('#m')).toHaveValue('ada@exemple.fr');
});
```

## Pièges courants

- Croire qu'un texte placé à côté d'un champ suffit : sans `for` ou imbrication, il n'est pas relié.
- Confondre le label et le texte grisé dans le champ (placeholder), qui disparaît à la saisie.

## À retenir

- Un label nomme un champ.
- Playwright le retrouve avec `getByLabel`.
