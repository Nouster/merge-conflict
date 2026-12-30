---
mot: FIND
titre: "Requêtes find de Testing Library"
niveau: 3
voir_aussi: [SEARCH, WAIT, VISIBLE, TIMEOUT]
docs:
  - titre: "Testing Library – About Queries"
    url: https://testing-library.com/docs/queries/about/
defis:
  - affirmation: "Par défaut, `findBy` attend au plus une seconde."
    reponse: vrai
    explication: "Le délai est configurable."
    phrase: "Le délai par défaut est d'une seconde."
  - affirmation: "`findBy` sert à vérifier qu'un élément est absent."
    reponse: faux
    explication: "On utilise `queryBy`."
    phrase: "Utiliser `findBy` pour vérifier une absence : la requête échoue après avoir attendu."
---

## Définition

Les requêtes `findBy` **renvoient une promesse et réessaient jusqu'à trouver l'élément**. Elles conviennent à ce qui apparaît après un appel asynchrone.

## Analogie

Guetter le bus à l'arrêt pendant un temps limité, au lieu de regarder une seule fois.

## En pratique

```javascript
import { render, screen } from '@testing-library/react';
import { createElement } from 'react';

test('affiche le profil', async () => {
  render(createElement(Profil, { id: 1 }));
  // findBy réessaie, getBy échouerait tout de suite
  const titre = await screen.findByRole('heading', { name: 'Ada' });
  expect(titre).toBeTruthy();
});
```

## Pièges courants

- Utiliser `findBy` pour vérifier une absence : la requête échoue après avoir attendu.
- Oublier `await` : on manipule une promesse au lieu de l'élément.

## À retenir

- `getBy` échoue tout de suite, `queryBy` renvoie `null`, `findBy` attend.
- Le délai par défaut est d'une seconde.
