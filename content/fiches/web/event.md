---
mot: EVENT
titre: Événement
niveau: 1
voir_aussi: [SCRIPT, ELEMENT]
docs:
  - titre: MDN – Event
    url: https://developer.mozilla.org/en-US/docs/Web/API/Event
defis:
  - affirmation: "Un écouteur d'événement reçoit un objet event qui décrit ce qui vient de se passer."
    reponse: vrai
    explication: "L'objet donne le type, la cible et les coordonnées de l'action."
    phrase: "Croire qu'un écouteur reçoit seulement une action : il reçoit un objet event qui la décrit."
  - affirmation: "Un événement ne peut être écouté que sur l'élément exact qui l'a déclenché."
    reponse: faux
    explication: "Les événements remontent dans l'arbre DOM : un parent peut les écouter."
    phrase: "Croire qu'un événement reste sur son élément : il remonte, et un parent peut l'écouter."
---

## Définition

Un **événement** est un signal émis par le navigateur quand l'utilisateur ou la page fait quelque chose : un clic, une touche, un chargement. Un **écouteur** du JavaScript réagit à ce signal et reçoit un objet event qui le décrit.

## Analogie

Une sonnette : elle sonne quand on appuie, et la personne à l'intérieur sait qui a sonné.

## En pratique

```javascript
const bouton = document.querySelector("button");
bouton.addEventListener("click", (e) => {
  console.log(e.type); // "click"
});
```

## Pièges courants

- Croire qu'un écouteur reçoit seulement une action : il reçoit un objet event qui la décrit.
- Croire qu'un événement reste sur son élément : il remonte, et un parent peut l'écouter.

## À retenir

- Un événement est un signal, un écouteur y répond.
- Il remonte dans l'arbre DOM.
