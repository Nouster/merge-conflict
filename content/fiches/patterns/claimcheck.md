---
mot: "CLAIMCHECK"
titre: "Claim check"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le destinataire va chercher le contenu avec la clé."
    reponse: vrai
    explication: "À la demande."
    phrase: "Messages légers."
  - affirmation: "Le message transporte toujours toute la charge."
    reponse: faux
    explication: "Une référence."
    phrase: "Oublier d'expirer les fichiers."
---

## Définition

Le **claim check** stocke la **charge lourde** à part et envoie une référence.

## Analogie

Le ticket de vestiaire.

## En Java

```java
record Message(String storageKey) { }   // la charge est ailleurs
```

## Pièges courants

- Oublier d'expirer les fichiers.
- Des références cassées.

## À retenir

- Messages légers.
- Nettoyer.
