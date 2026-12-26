---
mot: "ANEMIC"
titre: "Anémique"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Déplacer la logique dans les objets les rend riches."
    reponse: vrai
    explication: "Règles protégées."
    phrase: "Règles dans le modèle."
  - affirmation: "Un modèle anémique encapsule ses règles."
    reponse: faux
    explication: "Non."
    phrase: "Mettre toute la logique dans des services."
---

## Définition

Un **modèle anémique** a des **données sans comportement**.

## Analogie

Un corps sans muscles.

## En Java

```java
class Order {
    int total;
    int getTotal() { return total; }
    void setTotal(int t) { total = t; }   // aucune règle
}
```

## Pièges courants

- Mettre toute la logique dans des services.
- Ajouter des setters par réflexe.

## À retenir

- Règles dans le modèle.
- Protéger les invariants.
