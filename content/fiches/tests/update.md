---
mot: UPDATE
titre: "Update (mise à jour)"
niveau: 1
voir_aussi: [CREATE, DELETE, READ]
docs:
  - titre: "Jest – Snapshot Testing"
    url: https://jestjs.io/docs/snapshot-testing
defis:
  - affirmation: "Après une mise à jour, on vérifie aussi ce qui ne devait pas changer."
    reponse: vrai
    explication: "Une mise à jour peut écraser d'autres champs."
    phrase: "On contrôle le changement et ce qui reste intact."
  - affirmation: "On peut mettre à jour des instantanés sans relire les différences."
    reponse: faux
    explication: "Un bug deviendrait la référence."
    phrase: "Mettre à jour des instantanés sans relire les différences."
---

## Définition

Un **update** **modifie un élément qui existe déjà**, sans en créer un nouveau. Pour le tester, on vérifie ce qui a changé et aussi ce qui devait rester intact.

## Analogie

Corriger une adresse dans un carnet : la fiche reste la même, une ligne change.

## En pratique

```javascript
const renommer = (user, nom) => ({ ...user, nom });

test('change seulement le nom', () => {
  const avant = { id: 1, nom: 'Ada' };
  const apres = renommer(avant, 'Alan'); // la mise à jour
  expect(apres).toEqual({ id: 1, nom: 'Alan' });
});
```

## Pièges courants

- Vérifier le champ modifié sans contrôler que les autres sont intacts.
- Mettre à jour des instantanés sans relire les différences.

## À retenir

- Update = modifier l'existant.
- On contrôle le changement et ce qui reste intact.
