---
mot: "DENORM"
titre: "Dénormalisation"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Elle évite des jointures au prix de mises à jour multiples."
    reponse: vrai
    explication: "Compromis."
    phrase: "Pour la lecture."
  - affirmation: "Elle supprime toute redondance."
    reponse: faux
    explication: "Elle en ajoute."
    phrase: "La faire sans besoin."
---

## Définition

La **dénormalisation** **duplique** des données pour lire vite.

## Analogie

Recopier l'adresse sur chaque colis.

## En Java

```java
record OrderView(long id, String customerName) { }
```

## Pièges courants

- La faire sans besoin.
- Oublier la mise à jour.

## À retenir

- Pour la lecture.
- Synchroniser.
