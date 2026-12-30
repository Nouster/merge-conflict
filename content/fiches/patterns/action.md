---
mot: "ACTION"
titre: "Action"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le reducer produit le nouvel état à partir de l'action."
    reponse: vrai
    explication: "Sans la modifier."
    phrase: "Objet simple."
  - affirmation: "Une action modifie l'état elle-même."
    reponse: faux
    explication: "Le reducer le fait."
    phrase: "La nommer comme une méthode impérative partout."
---

## Définition

Une **action** **décrit un événement** envoyé au store.

## Analogie

Un bon de commande.

## En Java

```java
record Action(String type, String payload) { }   // ce qui s'est passé
```

## Pièges courants

- La nommer comme une méthode impérative partout.
- Y mettre des fonctions.

## À retenir

- Objet simple.
- Un type et des données.
