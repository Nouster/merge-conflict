---
mot: "JPA"
titre: "JPA"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "JPA définit des annotations, un fournisseur les exécute."
    reponse: vrai
    explication: "Norme contre implémentation."
    phrase: "Spécification."
  - affirmation: "JPA est une base de données."
    reponse: faux
    explication: "Une spécification."
    phrase: "Charger tout en paresseux sans y penser."
---

## Définition

**JPA** est la **norme Java** de correspondance objet-relationnel.

## Analogie

Le cahier des charges du traducteur.

## En Java

```java
class User2 { Long id; String name; }
```

## Pièges courants

- Charger tout en paresseux sans y penser.
- Exposer les entités.

## À retenir

- Spécification.
- Hibernate l'implémente.
