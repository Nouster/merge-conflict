---
mot: "TIER"
titre: "Niveau physique"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Deux couches logiques peuvent tourner sur la même machine."
    reponse: vrai
    explication: "Ce ne sont pas deux niveaux physiques."
    phrase: "Physique contre logique."
  - affirmation: "Couche et niveau physique sont toujours identiques."
    reponse: faux
    explication: "Ils diffèrent."
    phrase: "Confondre couche logique et niveau physique."
---

## Définition

Un **niveau physique** (tier) est une **machine ou un groupe** d'une architecture répartie.

## Analogie

Cuisine, salle et entrepôt dans des bâtiments différents.

## En Java

```java
interface Database { String query(String q); }   // vit sur un autre niveau physique
class AppServer {
    AppServer(Database db) { }
}
```

## Pièges courants

- Confondre couche logique et niveau physique.
- Multiplier les niveaux sans besoin.

## À retenir

- Physique contre logique.
- Chaque niveau se déploie à part.
