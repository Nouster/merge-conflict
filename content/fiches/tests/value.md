---
mot: VALUE
titre: "Value (valeur)"
niveau: 1
voir_aussi: [EXPECTED, ACTUAL, DATA]
docs:
  - titre: "Jest – Expect"
    url: https://jestjs.io/docs/expect
defis:
  - affirmation: "Pour les nombres à virgule, Jest propose `toBeCloseTo`."
    reponse: vrai
    explication: "Il tolère une petite erreur d'arrondi."
    phrase: "Pour les décimaux, utiliser `toBeCloseTo`."
  - affirmation: "`toBe` compare le contenu de deux objets."
    reponse: faux
    explication: "Il compare les références."
    phrase: "Utiliser `toBe` pour comparer le contenu de deux objets."
---

## Définition

Une **value** est une **donnée concrète** : un nombre, un texte, un booléen. Un test compare la valeur produite à celle qu'on attend.

## Analogie

Le chiffre lu sur une balance : c'est lui qu'on compare au poids de la recette.

## En pratique

```javascript
test('compare des valeurs', () => {
  const total = 40 + 2;
  expect(total).toBe(42); // valeur simple
  expect({ n: total }).toEqual({ n: 42 }); // contenu d'un objet
});
```

## Pièges courants

- Utiliser `toBe` pour comparer le contenu de deux objets.
- Comparer des nombres à virgule à l'identique : `0.1 + 0.2` ne vaut pas `0.3`.

## À retenir

- `toBe` pour les valeurs simples, `toEqual` pour le contenu.
- Pour les décimaux, utiliser `toBeCloseTo`.
