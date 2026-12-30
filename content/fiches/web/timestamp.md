---
mot: TIMESTAMP
titre: "Horodatage"
niveau: 3
voir_aussi: [LOGGING]
docs:
  - titre: "MDN – Date"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
defis:
  - affirmation: "Un timestamp compte les unités écoulées depuis l'epoch Unix, le 1er janvier 1970 en UTC."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Un timestamp compte les unités écoulées depuis l'epoch Unix, le 1er janvier 1970 en UTC."
    phrase: "Un timestamp compte les unités écoulées depuis l'epoch Unix, le 1er janvier 1970 en UTC."
  - affirmation: "Un timestamp Unix est exprimé dans le fuseau horaire local de l'utilisateur."
    reponse: faux
    explication: "Il représente un instant absolu, toujours en UTC ; seul l'affichage applique le fuseau."
    phrase: "Croire qu'un timestamp porte un fuseau horaire : il vaut toujours UTC, c'est l'affichage qui applique le fuseau local."
---

## Définition

Un **timestamp** est un nombre qui repère un instant. En Unix et en JavaScript, il compte les unités écoulées depuis l'epoch, le 1er janvier 1970 à 00:00:00 UTC.

## Analogie

Le numéro de page d'un livre : il indique une position précise, sans dire à quoi elle correspond.

## En pratique

```javascript
const enSecondes = Math.floor(Date.now() / 1000);
const enMillisecondes = Date.now();
console.log(new Date(enSecondes * 1000).toISOString());
```

## Pièges courants

- Mélanger secondes et millisecondes : `1735171200` et `1735171200000` ne désignent pas la même date.
- Croire qu'un timestamp porte un fuseau horaire : il vaut toujours UTC, c'est l'affichage qui applique le fuseau local.

## À retenir

- Un timestamp compte les unités écoulées depuis l'epoch Unix, le 1er janvier 1970 en UTC.
- Un timestamp ne porte pas de fuseau horaire : il représente un instant absolu.
