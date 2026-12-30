---
mot: "SESSION"
titre: "Session"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La session est souvent portée par un cookie."
    reponse: vrai
    explication: "HTTP étant sans état."
    phrase: "Identifiant aléatoire."
  - affirmation: "HTTP se souvient seul des utilisateurs."
    reponse: faux
    explication: "Non."
    phrase: "Stocker de gros objets."
---

## Définition

Une **session** garde l'**état d'un utilisateur** entre requêtes.

## Analogie

Le ticket de vestiaire.

## En Java

```java
class Sessions {
    java.util.Map<String, String> users = new java.util.HashMap<>();   // id de session → utilisateur
}
```

## Pièges courants

- Stocker de gros objets.
- Un identifiant prévisible.

## À retenir

- Identifiant aléatoire.
- Expiration.
