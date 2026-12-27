---
mot: "TOLERANT"
titre: "Lecteur tolérant"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un producteur peut ajouter un champ sans casser ces lecteurs."
    reponse: vrai
    explication: "Évolution."
    phrase: "Lire le nécessaire."
  - affirmation: "Tolérer signifie tout valider strictement."
    reponse: faux
    explication: "Non."
    phrase: "Rejeter tout champ nouveau."
---

## Définition

Le **lecteur tolérant** **ignore ce qu'il ne connaît pas**.

## Analogie

Ne lire que les lignes utiles.

## En Java

```java
record Event2(String id) { }   // champs inconnus ignorés à la désérialisation
```

## Pièges courants

- Rejeter tout champ nouveau.
- Accepter tout aveuglément.

## À retenir

- Lire le nécessaire.
- Ignorer le reste.
