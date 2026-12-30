---
mot: EACH
titre: Tests paramétrés avec test.each
niveau: 3
voir_aussi: [PARAMETER, ROW, TABLE, BEFOREALL]
docs:
  - titre: Jest – test.each
    url: https://jestjs.io/docs/api#testeachtablename-fn-timeout
defis:
  - affirmation: "Chaque ligne passée à `test.each` donne un test distinct."
    reponse: vrai
    explication: "Le rapport les liste séparément."
    phrase: "`test.each` crée un test par ligne de données."
  - affirmation: "Une boucle `for` dans un seul test exécute tous les cas même après un échec."
    reponse: faux
    explication: "Le premier échec interrompt le test."
    phrase: "Écrire une boucle `for` dans un seul test : le premier échec masque les cas suivants."
---

## Définition

`test.each` **joue le même test une fois par jeu de données**. Chaque ligne devient un cas distinct dans le rapport, avec son propre résultat.

## Analogie

Un examinateur pose la même question à chaque élève et note chacun séparément.

## En pratique

```javascript
const add = (a, b) => a + b;

test.each([
  [1, 1, 2],
  [2, 3, 5],
])('add(%i, %i) vaut %i', (a, b, total) => {
  expect(add(a, b)).toBe(total); // une exécution par ligne
});
```

## Pièges courants

- Écrire une boucle `for` dans un seul test : le premier échec masque les cas suivants.
- Donner le même titre à tous les cas : le rapport ne dit plus lequel a échoué.

## À retenir

- `test.each` crée un test par ligne de données.
- Le titre accepte des formats comme `%i` et `%s`.
