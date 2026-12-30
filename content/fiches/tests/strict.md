---
mot: STRICT
titre: "Mode strict"
niveau: 2
voir_aussi: [STUB, MOCKITO]
docs:
  - titre: "Playwright – Locators"
    url: https://playwright.dev/docs/locators
defis:
  - affirmation: "Un clic Playwright choisit le premier de deux boutons trouvés."
    reponse: faux
    explication: "Il échoue : le localisateur est ambigu."
    phrase: "Un localisateur doit viser un seul élément."
  - affirmation: "Avec `MockitoExtension`, une réponse programmée mais inutile fait échouer le test."
    reponse: vrai
    explication: "`UnnecessaryStubbingException` le signale."
    phrase: "Mockito a aussi un mode strict : une réponse programmée jamais utilisée échoue."
---

## Définition

En **mode strict**, Playwright fait **échouer** une action dont le localisateur trouve **plusieurs éléments**, plutôt que de cliquer au hasard. Mockito a le sien : il refuse une réponse programmée mais **jamais utilisée**.

## Analogie

« Passe-moi le livre » devant une étagère pleine : mieux vaut demander lequel.

## En pratique

```javascript
// deux boutons « Supprimer » : strict mode violation
await page.getByRole('button', { name: 'Supprimer' }).click();

// un seul élément visé
await page.getByRole('row', { name: 'Ada' })
  .getByRole('button', { name: 'Supprimer' }).click();
```

## Pièges courants

- Ajouter `first()` pour faire taire l'erreur : on clique peut-être sur le mauvais bouton.
- Compter sur l'ordre des éléments, qui peut changer.

## À retenir

- Un localisateur doit viser un seul élément.
- Mockito a aussi un mode strict : une réponse programmée jamais utilisée échoue.
