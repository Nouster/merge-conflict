---
mot: "API"
titre: "API"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une méthode publique d'une bibliothèque fait partie de son API."
    reponse: vrai
    explication: "Des clients en dépendent."
    phrase: "Une API est un contrat."
  - affirmation: "On peut toujours changer une API publiée sans conséquence."
    reponse: faux
    explication: "Les clients cassent."
    phrase: "Exposer des détails internes dans l'API."
---

## Définition

Une **API** est l'ensemble des **opérations qu'un code offre** aux autres.

## Analogie

Le menu d'un restaurant : ce qu'on peut commander.

## En Java

```java
interface Library {
    String find(String title);   // ce que les autres peuvent appeler
}
```

## Pièges courants

- Exposer des détails internes dans l'API.
- Changer une signature publiée sans prévenir.

## À retenir

- Une API est un contrat.
- Ce qui n'est pas exposé reste libre de changer.
