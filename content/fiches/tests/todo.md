---
mot: TODO
titre: "test.todo"
niveau: 2
voir_aussi: [SKIP, TEST, FIX]
docs:
  - titre: "Jest – Globals"
    url: https://jestjs.io/docs/api
defis:
  - affirmation: "Un test `skip` existe déjà mais n'est pas exécuté."
    reponse: vrai
    explication: "À la différence de `todo`, son corps est écrit."
    phrase: "`skip` : écrit mais ignoré."
  - affirmation: "On peut donner un corps à `test.todo`, il sera exécuté."
    reponse: faux
    explication: "`test.todo` n'accepte qu'un titre."
    phrase: "Passer une fonction à `test.todo` : Jest signale une erreur."
---

## Définition

**`test.todo`** note **un test à écrire** : il n'a qu'un titre, pas de corps, et le résumé le compte à part. L'idée reste visible sans faire échouer la suite.

## Analogie

Un pense-bête collé sur le frigo : la course n'est pas faite, mais elle n'est pas oubliée.

## En pratique

```javascript
test('additionne deux prix', () => {
  expect(2 + 3).toBe(5);
});

test.todo('gère un panier vide'); // titre seul, sans corps
```

## Pièges courants

- Passer une fonction à `test.todo` : Jest signale une erreur.
- Confondre avec `test.skip`, qui garde un test déjà écrit sans l'exécuter.

## À retenir

- `todo` : pas encore écrit.
- `skip` : écrit mais ignoré.
