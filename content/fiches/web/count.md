---
mot: "COUNT"
titre: "Compter"
niveau: 2
voir_aussi: [TOTAL, SEQUENTIAL]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/size
defis:
  - reponse: vrai
    affirmation: "Map.prototype.size, en JavaScript, donne le nombre d'entrées sans les recompter."
    explication: "size renvoie le nombre d'entrées d'une Map sans parcourir la structure."
    phrase: "Map.prototype.size, en JavaScript, donne le nombre d'entrées sans les recompter."
  - reponse: faux
    affirmation: "Count donne toujours le nombre total d'éléments, même sur une seule page."
    explication: "count peut ne compter que la page ; le total, lui, couvre toute la liste."
    phrase: "Ne pas confondre count et total : count peut ne compter que la page, total la liste entière."
---

## Définition

Dans une API, **count** désigne le nombre d'éléments renvoyés ou comptés, souvent exposé dans une réponse paginée. En base de données, la fonction COUNT compte les lignes d'un résultat.

## Analogie

C'est le pointage à la sortie : on compte les personnes, sans les regarder une à une.

## En pratique

```javascript
const scores = new Map([["ada", 3], ["linus", 5]]);
console.log(scores.size); // 2
```

## Pièges courants

- Ne pas confondre count et total : count peut ne compter que la page, total la liste entière.
- COUNT(*) compte aussi les lignes où une colonne est nulle, alors que COUNT(colonne) les ignore.

## À retenir

- La fonction COUNT compte les lignes d'un résultat en SQL.
- Map.prototype.size, en JavaScript, donne le nombre d'entrées sans les recompter.
