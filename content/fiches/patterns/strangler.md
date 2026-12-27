---
mot: "STRANGLER"
titre: "Figuier étrangleur"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "COMMENTS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "La migration progressive réduit le risque d'une réécriture totale."
    reponse: vrai
    explication: "Chaque pas se vérifie."
    phrase: "Route après route."
  - affirmation: "Ce patron réécrit tout puis bascule en une fois."
    reponse: faux
    explication: "Il est progressif."
    phrase: "Vouloir tout basculer d'un coup."
---

## Définition

Le **figuier étrangleur** **migre pas à pas** : le neuf entoure l'ancien jusqu'à le remplacer.

## Analogie

Rénover une ville quartier par quartier.

## En Java

```java
class Router {
    boolean useNew(String path) { return path.startsWith("/orders"); }   // bascule partielle
}
```

## Pièges courants

- Vouloir tout basculer d'un coup.
- Laisser les deux systèmes pour toujours.

## À retenir

- Route après route.
- L'ancien finit retiré.
