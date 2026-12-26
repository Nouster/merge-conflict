---
mot: "LAYERED"
titre: "En couches"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Dans ce style, la présentation s'appuie sur le métier."
    reponse: vrai
    explication: "Pas l'inverse."
    phrase: "Simple à comprendre."
  - affirmation: "Les couches basses appellent les hautes."
    reponse: faux
    explication: "Jamais."
    phrase: "Sauter des couches."
---

## Définition

Une architecture **en couches** : chaque niveau **ne dépend que du suivant**.

## Analogie

Les étages d'un immeuble.

## En Java

```java
interface Data { String load(); }
class Business { Business(Data data) { } }   // dépend vers le bas
```

## Pièges courants

- Sauter des couches.
- Faire remonter la dépendance.

## À retenir

- Simple à comprendre.
- Risque de couches vides.
