---
mot: "FILTERING"
titre: "Filtrage"
niveau: 2
voir_aussi: [COUNT, RANGE]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
defis:
  - reponse: vrai
    affirmation: "Array.prototype.filter() renvoie un nouveau tableau et ne modifie pas l'original."
    explication: "filter() construit un nouveau tableau à partir des éléments retenus."
    phrase: "Array.prototype.filter() renvoie un nouveau tableau et ne modifie pas l'original."
  - reponse: faux
    affirmation: "Filtrer côté client réduit toujours la quantité de données transférée."
    explication: "Le filtre côté client agit après réception : les données ont déjà voyagé."
    phrase: "Un filtre appliqué côté client, après téléchargement, ne réduit pas le trafic réseau."
---

## Définition

Le **filtrage** restreint les résultats d'une liste selon des paramètres de requête, comme `?statut=ouvert`, pour ne transférer que les données utiles. En JavaScript, la méthode `Array.prototype.filter()` applique la même idée à un tableau.

## Analogie

C'est un tamis : seuls les éléments qui passent la maille restent dans la réponse.

## En pratique

```javascript
const articles = [{ titre: "A", statut: "ouvert" }, { titre: "B", statut: "ferme" }];
const ouverts = articles.filter((a) => a.statut === "ouvert");
console.log(ouverts.length); // 1
```

## Pièges courants

- Un filtre appliqué côté client, après téléchargement, ne réduit pas le trafic réseau.
- Ne pas confondre filtrage et tri : filtrer retire des éléments, trier change seulement leur ordre.

## À retenir

- Le filtrage réduit le nombre d'éléments renvoyés.
- Array.prototype.filter() renvoie un nouveau tableau et ne modifie pas l'original.
