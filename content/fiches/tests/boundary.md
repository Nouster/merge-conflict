---
mot: BOUNDARY
titre: "Valeur limite"
niveau: 2
voir_aussi: [EDGE, EQUIVALENCE, VALID, INVALID]
docs:
  - titre: "ISTQB Glossary"
    url: https://glossary.istqb.org/
defis:
  - affirmation: "On teste la valeur du seuil et ses voisines immédiates."
    reponse: vrai
    explication: "C'est là que `<` et `<=` diffèrent."
    phrase: "Tester juste avant, sur et juste après le seuil."
  - affirmation: "Une valeur au milieu de chaque classe suffit à couvrir les frontières."
    reponse: faux
    explication: "Les erreurs de comparaison passeraient."
    phrase: "Ne tester qu'une valeur au milieu de chaque classe."
---

## Définition

L'analyse des valeurs aux limites (**boundary** value analysis) teste **les frontières entre classes d'équivalence**. Les erreurs de comparaison s'y concentrent.

## Analogie

Un manège réservé aux plus de 120 cm : on vérifie avec 119, 120 et 121, pas avec 150.

## En pratique

```javascript
const majeur = (age) => age >= 18;

test.each([
  [17, false],
  [18, true], // la frontière elle-même
  [19, true],
])('majeur(%i) vaut %s', (age, attendu) => {
  expect(majeur(age)).toBe(attendu);
});
```

## Pièges courants

- Ne tester qu'une valeur au milieu de chaque classe.
- Oublier la valeur exactement égale au seuil.

## À retenir

- Tester juste avant, sur et juste après le seuil.
- Partir des classes d'équivalence.
