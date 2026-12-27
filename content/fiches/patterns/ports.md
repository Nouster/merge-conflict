---
mot: "PORTS"
titre: "Ports"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les ports rendent le cœur testable sans infrastructure."
    reponse: vrai
    explication: "Faux adaptateurs."
    phrase: "Définis par le domaine."
  - affirmation: "Les ports appartiennent à la base."
    reponse: faux
    explication: "Au cœur."
    phrase: "Y exposer des types techniques."
---

## Définition

Les **ports** sont les **interfaces du cœur** vers l'extérieur.

## Analogie

Les prises d'un appareil.

## En Java

```java
interface LoadUser { String byId(long id); }   // port
```

## Pièges courants

- Y exposer des types techniques.
- Un port par méthode.

## À retenir

- Définis par le domaine.
- Les adaptateurs s'y branchent.
