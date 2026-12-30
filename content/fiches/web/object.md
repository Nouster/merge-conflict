---
mot: OBJECT
titre: OBJECT
niveau: 1
voir_aussi: [MAP, PROPERTY]
docs:
  - titre: "MDN – Travailler avec des objets"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
defis:
  - affirmation: "Une affectation entre deux objets copie la référence, pas les données."
    reponse: vrai
    explication: "Les deux noms désignent alors le même objet."
    phrase: "Une affectation copie la référence, pas les données."
  - affirmation: "Une clé d'objet JavaScript doit toujours être entre guillemets."
    reponse: faux
    explication: "Les guillemets sont obligatoires en JSON, pas en JavaScript."
    phrase: "Confondre un objet JSON (clés entre guillemets doubles) avec un objet JavaScript."
---

## Définition

Un **objet** est une collection de paires clé-valeur, écrite entre accolades. Ses clés sont des noms, et ses valeurs peuvent être n'importe quoi, y compris d'autres objets.

## Analogie

Une fiche d'identité : un nom de champ à gauche, sa valeur à droite.

## En pratique

```javascript
const personne = {
  nom: 'Ada',
  age: 36
};
console.log(personne.nom);
```

## Pièges courants

- Confondre un objet JSON (clés entre guillemets doubles) avec un objet JavaScript.
- Copier un objet puis le modifier : les deux variables pointent vers le même objet.

## À retenir

- Un objet regroupe des propriétés nommées par des clés.
- Une affectation copie la référence, pas les données.
