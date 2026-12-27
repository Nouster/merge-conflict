---
mot: ARROW
titre: ARROW
niveau: 1
voir_aussi: [CONST, ASYNC]
docs:
  - titre: "MDN – Fonctions fléchées"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions
defis:
  - affirmation: "Une fonction fléchée n'a pas de this propre."
    reponse: vrai
    explication: "Elle reprend le this de l'endroit où elle est écrite."
    phrase: "Une fonction fléchée n'a pas de this propre."
  - affirmation: "Avec un seul paramètre, les parenthèses autour de n sont toujours obligatoires."
    reponse: faux
    explication: "Avec un seul paramètre, elles sont facultatives ; avec deux ou plus, elles sont obligatoires."
    phrase: "Oublier les parenthèses avec plusieurs paramètres : (a, b) => a + b est obligatoire."
---

## Définition

Une **fonction fléchée** s'écrit avec `=>` : `(n) => n * 2`. Elle est plus courte, et n'a pas de this propre : elle reprend celui de l'endroit où elle est écrite.

## Analogie

Un raccourci vers une adresse déjà connue : même destination, sans relire tout l'itinéraire.

## En pratique

```javascript
const doubler = (n) => n * 2;
console.log(doubler(21)); // 42
```

## Pièges courants

- Utiliser une fonction fléchée comme méthode d'objet : son this n'est pas l'objet.
- Oublier les parenthèses avec plusieurs paramètres : (a, b) => a + b est obligatoire.

## À retenir

- => écrit une fonction courte.
- Une fonction fléchée n'a pas de this propre.
