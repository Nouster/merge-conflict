---
mot: TRY
titre: "Bloc try"
niveau: 1
voir_aussi: [CATCH, ERROR, THROWS, CRASH]
docs:
  - titre: "MDN – try...catch"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch
defis:
  - affirmation: "`try` entoure le code qui risque d'échouer."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "`try` entoure le code risqué."
  - affirmation: "Il vaut mieux un seul grand `try` pour tout le programme."
    reponse: faux
    explication: "On ne saurait plus ce qui a échoué."
    phrase: "Mettre tout le programme dans un seul `try` : on ne sait plus ce qui a échoué."
---

## Définition

Le bloc `try` **entoure le code qui peut échouer**. Il est suivi d'un `catch` pour traiter l'erreur, d'un `finally` pour nettoyer, ou des deux.

## Analogie

Essayer une clé dans une serrure, en ayant prévu quoi faire si elle bloque.

## En pratique

```javascript
let resultat;
try {
  resultat = JSON.parse('{oups'); // code qui peut échouer
} catch (erreur) {
  resultat = null;
}
```

## Pièges courants

- Mettre tout le programme dans un seul `try` : on ne sait plus ce qui a échoué.
- Dans un test, attraper l'erreur d'une assertion et la taire.

## À retenir

- `try` entoure le code risqué.
- On garde le bloc `try` le plus court possible.
