---
mot: OFFSET
titre: "Offset et pagination"
niveau: 3
voir_aussi: [LIMIT, PAGE, ORDER, ROW]
docs:
  - titre: "PostgreSQL – LIMIT and OFFSET"
    url: https://www.postgresql.org/docs/current/queries-limit.html
defis:
  - affirmation: "Un tri sur une clé unique stabilise la pagination."
    reponse: vrai
    explication: "L'ordre devient déterministe."
    phrase: "Un tri sur une clé unique stabilise les pages."
  - affirmation: "La page 2 avec 10 éléments par page commence à l'offset 2."
    reponse: faux
    explication: "Elle commence à l'offset 10."
    phrase: "Confondre numéro de page et offset : la page 2 de 10 commence à l'offset 10."
---

## Définition

Un offset est **un décalage compté depuis le début** : lignes à sauter, position dans un fichier ou dans un flux. En pagination, il demande un tri stable pour ne rien répéter.

## Analogie

Reprendre un livre à la page 40 : si on ajoute des pages avant, on ne tombe plus au même endroit.

## En pratique

```javascript
const items = [1, 2, 3, 4, 5, 6];

function page(offset, limit) {
  return items.slice(offset, offset + limit);
}

test('deuxième page', () => {
  // on saute les deux premiers éléments
  expect(page(2, 2)).toEqual([3, 4]);
});
```

## Pièges courants

- Paginer sans tri déterministe : des lignes se répètent ou manquent.
- Confondre numéro de page et offset : la page 2 de 10 commence à l'offset 10.

## À retenir

- L'offset compte à partir de zéro.
- Un tri sur une clé unique stabilise les pages.
