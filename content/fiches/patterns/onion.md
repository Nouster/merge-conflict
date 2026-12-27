---
mot: "ONION"
titre: "Oignon"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "L'infrastructure est dans l'anneau extérieur."
    reponse: vrai
    explication: "Elle dépend du cœur."
    phrase: "Domaine au centre."
  - affirmation: "Le domaine dépend de la base."
    reponse: faux
    explication: "Non."
    phrase: "Dépendre vers l'extérieur."
---

## Définition

L'**architecture en oignon** : des **anneaux** dont les dépendances vont vers le centre.

## Analogie

Les couches d'un oignon.

## En Java

```java
interface Repo3 { }   // défini au centre, implémenté dehors
```

## Pièges courants

- Dépendre vers l'extérieur.
- Anneaux décoratifs.

## À retenir

- Domaine au centre.
- Inversion.
