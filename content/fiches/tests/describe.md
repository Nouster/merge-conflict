---
mot: DESCRIBE
titre: "describe"
niveau: 1
voir_aussi: [SUITE, NESTED, DISPLAYNAME]
docs:
  - titre: "Jest – Globals"
    url: https://jestjs.io/docs/api
defis:
  - affirmation: "Le titre d'un `describe` apparaît dans le rapport."
    reponse: vrai
    explication: "Il précède le titre de chaque test du groupe."
    phrase: "Le rapport reprend son titre, ce qui montre vite quelle partie échoue."
  - affirmation: "Un `describe` sans `test` vérifie quand même le code."
    reponse: faux
    explication: "Il ne fait que regrouper."
    phrase: "Croire que `describe` exécute une vérification : seuls les `test` vérifient."
---

## Définition

`describe` est une fonction de Jest qui **regroupe des tests autour d'un même sujet**. Le rapport reprend son titre, ce qui montre vite quelle partie échoue.

## Analogie

Un intercalaire dans un classeur : il range les fiches qui parlent de la même chose.

## En pratique

```javascript
describe('addition', () => { // le groupe
  test('ajoute deux nombres', () => {
    expect(1 + 2).toBe(3);
  });

  test('accepte zéro', () => {
    expect(0 + 2).toBe(2);
  });
});
```

## Pièges courants

- Croire que `describe` exécute une vérification : seuls les `test` vérifient.
- Écrire de la préparation directement dans `describe` : elle s'exécute avant tous les tests.

## À retenir

- `describe` range les tests par sujet.
- Les vérifications restent dans les `test`.
