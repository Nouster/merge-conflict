---
mot: "CONFIG"
titre: "Configuration"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Changer la configuration ne demande pas de recompiler."
    reponse: vrai
    explication: "Elle est externe."
    phrase: "Elle varie selon l'environnement."
  - affirmation: "Les secrets vont dans le code source."
    reponse: faux
    explication: "Jamais."
    phrase: "Écrire des secrets dans le dépôt."
---

## Définition

La **configuration** regroupe les **réglages externes au code**.

## Analogie

Le thermostat réglable sans toucher à la chaudière.

## En Java

```java
record Config(String url, int timeout) { }   // lue au démarrage
```

## Pièges courants

- Écrire des secrets dans le dépôt.
- Éparpiller des valeurs en dur.

## À retenir

- Elle varie selon l'environnement.
- Le code reste le même.
