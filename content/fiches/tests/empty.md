---
mot: EMPTY
titre: "Empty (vide)"
niveau: 1
voir_aussi: [EDGE, "NULL", SIZE]
docs:
  - titre: "Javadoc – String.isEmpty"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html
defis:
  - affirmation: "Toujours tester le cas vide d'une collection."
    reponse: vrai
    explication: "Le cas vide d'une collection mérite un test."
    phrase: "Toujours tester le cas vide d'une collection."
  - affirmation: "On peut appeler sans risque une méthode sur `null`, comme sur une liste vide."
    reponse: faux
    explication: "Sur `null`, l'appel provoque une exception."
    phrase: "Confondre vide et `null` : appeler une méthode sur `null` provoque une exception."
---

## Définition

Une valeur **empty** existe mais **ne contient aucun élément** : chaîne `""`, liste sans entrée. C'est un cas limite classique, où le code divise par zéro ou lit un premier élément absent.

## Analogie

Une boîte à œufs sans œufs : la boîte est bien là, mais il n'y a rien à casser.

## En pratique

```javascript
test('un panier vide coûte 0', () => {
  const panier = [];
  const total = panier.reduce((s, p) => s + p.prix, 0); // cas vide
  expect(panier).toHaveLength(0);
  expect(total).toBe(0);
});
```

## Pièges courants

- Confondre vide et `null` : appeler une méthode sur `null` provoque une exception.
- Ne tester qu'avec des listes déjà remplies.

## À retenir

- Vide = présent mais sans contenu.
- Toujours tester le cas vide d'une collection.
