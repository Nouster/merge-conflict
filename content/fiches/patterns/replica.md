---
mot: "REPLICA"
titre: "Réplique"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une réplique asynchrone peut servir des données en retard."
    reponse: vrai
    explication: "Selon le délai."
    phrase: "Lectures réparties."
  - affirmation: "Toutes les répliques sont toujours identiques."
    reponse: faux
    explication: "Pas en asynchrone."
    phrase: "Lire juste après écrire sur une réplique."
---

## Définition

Une **réplique** est une **copie** d'un service ou de données pour répartir ou survivre.

## Analogie

Des photocopies d'un formulaire.

## En Java

```java
record Replica(String host, boolean primary) { }
```

## Pièges courants

- Lire juste après écrire sur une réplique.
- Aucune surveillance du retard.

## À retenir

- Lectures réparties.
- Retard possible.
