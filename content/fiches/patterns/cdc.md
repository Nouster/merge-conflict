---
mot: "CDC"
titre: "CDC"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Lire le journal de la base évite d'écrire deux fois."
    reponse: vrai
    explication: "Cohérence."
    phrase: "Depuis le journal."
  - affirmation: "Le CDC interroge la table en boucle par défaut."
    reponse: faux
    explication: "Il suit le journal."
    phrase: "Exposer le schéma interne comme contrat."
---

## Définition

La **capture des changements** **publie les modifications** de la base.

## Analogie

Un greffier qui note chaque acte.

## En Java

```java
record Change(String table, String op) { }
```

## Pièges courants

- Exposer le schéma interne comme contrat.
- Ignorer l'ordre.

## À retenir

- Depuis le journal.
- Sans double écriture.
