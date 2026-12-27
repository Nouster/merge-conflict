---
mot: EDGE
titre: "Edge case"
niveau: 1
voir_aussi: [CASE, EMPTY, INVALID]
docs:
  - titre: "Glossaire ISTQB"
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Il faut tester la borne et les valeurs juste à côté."
    reponse: vrai
    explication: "Les erreurs d'un cran se voient là."
    phrase: "Tester la borne et juste à côté."
  - affirmation: "Ne tester que le cas normal suffit."
    reponse: faux
    explication: "Les extrémités cachent souvent des bugs."
    phrase: "Ne tester que le cas normal."
---

## Définition

Un edge case est un **cas situé aux extrémités de ce que le code accepte** : vide, zéro, maximum. Les bugs s'y cachent souvent, d'où l'intérêt de les tester.

## Analogie

Un pont se vérifie avec le camion le plus lourd autorisé, pas seulement avec une voiture.

## En pratique

```javascript
const majeur = (age) => age >= 18;

test('cas limites autour de 18 ans', () => {
  expect(majeur(17)).toBe(false);
  expect(majeur(18)).toBe(true); // la borne exacte
});
```

## Pièges courants

- Ne tester que le cas normal.
- Oublier la liste vide ou la valeur `0`.

## À retenir

- Tester la borne et juste à côté.
- Vide, zéro et maximum sont de bons réflexes.
