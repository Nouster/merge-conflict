---
mot: "PERSISTENCE"
titre: "Persistance"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La couche de persistance isole la base du métier."
    reponse: vrai
    explication: "Changer plus facilement."
    phrase: "Couche dédiée."
  - affirmation: "La persistance vit dans la vue."
    reponse: faux
    explication: "Dans l'infrastructure."
    phrase: "Mêler persistance et métier."
---

## Définition

La **persistance** **conserve les données** au-delà du processus.

## Analogie

Le classement d'un dossier.

## En Java

```java
interface Repo<T> { void save(T t); }
```

## Pièges courants

- Mêler persistance et métier.
- Ouvrir des sessions partout.

## À retenir

- Couche dédiée.
- Transactions.
