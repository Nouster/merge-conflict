---
mot: "GUARD"
titre: "Garde"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La première étiquette compatible dont la garde est vraie gagne."
    reponse: vrai
    explication: "Ordre."
    phrase: "Ordre important."
  - affirmation: "Les gardes s'évaluent toutes."
    reponse: faux
    explication: "La première suffit."
    phrase: "Gardes qui se recouvrent mal."
---

## Définition

Une **garde** est la **condition** qui autorise une branche ou une transition.

## Analogie

Le videur.

## En Java

```java
class Shape2 {
    String k(Object o) {
        if (o instanceof Integer i && i > 0) return "positif";   // garde
        return "autre";
    }
}
```

## Pièges courants

- Gardes qui se recouvrent mal.
- Effets dans la condition.

## À retenir

- Ordre important.
- `default`.
