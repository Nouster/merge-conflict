---
mot: TYPEOF
titre: TYPEOF
niveau: 1
voir_aussi: ["NULL", ARRAY]
docs:
  - titre: "MDN – typeof"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof
defis:
  - affirmation: "typeof renvoie une chaîne, comme 'number' ou 'string'."
    reponse: vrai
    explication: "Le résultat est toujours du texte, à comparer avec des guillemets."
    phrase: "typeof renvoie une chaîne décrivant la nature d'une valeur."
  - affirmation: "typeof null renvoie 'null'."
    reponse: faux
    explication: "C'est un bug historique : le résultat est 'object'."
    phrase: "Croire que typeof null vaut 'null' : il renvoie 'object', un bug historique."
---

## Définition

L'opérateur **typeof** renvoie une chaîne qui désigne le type d'une valeur, comme 'number' ou 'string'. Il ne lève pas d'erreur, même sur une variable non déclarée.

## Analogie

Une étiquette collée sur un colis : elle dit ce qu'il contient, sans l'ouvrir.

## En pratique

```javascript
console.log(typeof 42);    // 'number'
console.log(typeof 'Ada'); // 'string'
console.log(typeof null);  // 'object'
```

## Pièges courants

- Croire que typeof null vaut 'null' : il renvoie 'object', un bug historique.
- Utiliser typeof pour tester un tableau : il renvoie 'object' ; utilise Array.isArray().

## À retenir

- typeof renvoie une chaîne décrivant la nature d'une valeur.
- typeof null vaut 'object' : pour tester null, compare directement avec null.
