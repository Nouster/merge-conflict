---
mot: "NEXT"
titre: "Page suivante"
niveau: 2
voir_aussi: [PREVIOUS, LAST]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols
defis:
  - reponse: vrai
    affirmation: "Chaque appel à next() d'un itérateur renvoie un objet avec les propriétés value et done."
    explication: "Chaque appel à next() avance d'un élément dans l'itération."
    phrase: "Chaque appel à next() d'un itérateur renvoie un objet avec les propriétés value et done."
  - reponse: faux
    affirmation: "Le lien next renvoie toujours à la première page de la liste."
    explication: "next avance dans la liste : il ne revient jamais à la première page."
    phrase: "Ne pas confondre next et previous : next avance dans la liste, previous revient en arrière."
---

## Définition

Dans une pagination, **next** désigne le lien vers la page suivante, à suivre pour charger la suite d'une liste. En JavaScript, la méthode `next()` d'un itérateur renvoie l'élément suivant.

## Analogie

C'est la flèche « suivant » d'un diaporama : elle fait avancer d'un cran sans demander le numéro.

## En pratique

```javascript
const it = [10, 20][Symbol.iterator]();
console.log(it.next()); // { value: 10, done: false }
```

## Pièges courants

- Ne pas confondre next et previous : next avance dans la liste, previous revient en arrière.
- Un lien next absent signale en général la dernière page, mais le client doit le vérifier dans la réponse.

## À retenir

- Le lien next mène à la page suivante d'une liste paginée.
- Chaque appel à next() d'un itérateur renvoie un objet avec les propriétés value et done.
