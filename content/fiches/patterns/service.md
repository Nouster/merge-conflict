---
mot: "SERVICE"
titre: "Service"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "GATEWAY"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un service se teste sans interface graphique."
    reponse: vrai
    explication: "Il ne dépend pas d'elle."
    phrase: "Le service porte les règles."
  - affirmation: "Le service est chargé de dessiner les pages."
    reponse: faux
    explication: "La vue s'en charge."
    phrase: "Tout mettre dans le contrôleur."
---

## Définition

Un **service** porte la **logique métier** entre le contrôleur et l'accès aux données.

## Analogie

Le chef de cuisine entre le serveur et la réserve.

## En Java

```java
interface Stock { int count(String item); }
class OrderService {
    private final Stock stock;
    OrderService(Stock stock) { this.stock = stock; }
    boolean canOrder(String item) { return stock.count(item) > 0; }   // règle métier
}
```

## Pièges courants

- Tout mettre dans le contrôleur.
- Créer des services qui ne font que relayer.

## À retenir

- Le service porte les règles.
- Il ne connaît pas l'écran.
