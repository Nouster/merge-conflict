---
mot: CODE
titre: "Code"
niveau: 1
voir_aussi: [TEST, REVIEW, LINT]
docs:
  - titre: "Jest – Démarrage"
    url: https://jestjs.io/docs/getting-started
defis:
  - affirmation: "Les tests sont du code qu'il faut soigner."
    reponse: vrai
    explication: "On les relit et les maintient comme le reste."
    phrase: "Les tests sont du code à soigner."
  - affirmation: "Un test gagne à recopier le calcul du code testé."
    reponse: faux
    explication: "Il faut une valeur attendue écrite à part."
    phrase: "Recopier dans le test le calcul du code testé : la même erreur passe deux fois."
---

## Définition

Le code est **l'ensemble des instructions écrites pour un programme**. On distingue le code de production, qui rend le service, du code de test, qui le contrôle.

## Analogie

La recette est le code de production ; la dégustation organisée est le code de test.

## En pratique

```javascript
function double(n) {
  return n * 2; // code de production
}

test('double un nombre', () => {
  expect(double(4)).toBe(8); // code de test
});
```

## Pièges courants

- Négliger la lisibilité des tests parce qu'ils ne sont pas livrés.
- Recopier dans le test le calcul du code testé : la même erreur passe deux fois.

## À retenir

- Les tests sont du code à soigner.
- Production et test sont rangés séparément.
