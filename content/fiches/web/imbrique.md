---
mot: IMBRIQUE
titre: Objet imbriqué
niveau: 1
voir_aussi: [JSON, ACCOLADE, PARSER]
docs:
  - titre: MDN – Travailler avec JSON
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON
defis:
  - affirmation: "JSON limite l'imbrication à deux niveaux."
    reponse: faux
    explication: "Il n'impose aucune limite."
    phrase: "JSON n'impose aucune limite d'imbrication, mais trop de niveaux gênent la lecture."
  - affirmation: "On lit un champ imbriqué en enchaînant les clés."
    reponse: vrai
    explication: "`livre.auteur.nom`."
    phrase: "On lit un champ imbriqué en enchaînant les clés."
---

## Définition

Un objet est **imbriqué** quand il est placé comme valeur dans un autre objet. On regroupe ainsi des données liées : l'auteur d'un livre, l'adresse d'un client. On y accède en enchaînant les clés.

## Analogie

Des poupées russes : chaque poupée en contient une autre.

## En pratique

```javascript
const livre = JSON.parse('{"titre":"Dune","auteur":{"nom":"Herbert"}}');
console.log(livre.auteur.nom);   // "Herbert"
```

## Pièges courants

- Lire `livre.auteur.nom` sans vérifier que `auteur` existe : erreur si le champ manque.
- Imbriquer sur dix niveaux des données qu'on pourrait garder à plat.

## À retenir

- On lit un champ imbriqué en enchaînant les clés.
- JSON n'impose aucune limite d'imbrication, mais trop de niveaux gênent la lecture.
