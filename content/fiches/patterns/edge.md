---
mot: "EDGE"
titre: "Périphérie"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La périphérie réduit la distance avec l'utilisateur."
    reponse: vrai
    explication: "Moins de latence."
    phrase: "Latence réduite."
  - affirmation: "L'edge ne peut rien mettre en cache."
    reponse: faux
    explication: "Si."
    phrase: "Y garder des secrets."
---

## Définition

L'**edge computing** exécute **près de l'utilisateur**.

## Analogie

Une agence de quartier.

## En Java

```java
class Edge {
    boolean cached(String path) { return path.startsWith("/static"); }   // servi en périphérie
}
```

## Pièges courants

- Y garder des secrets.
- Supposer un état partagé.

## À retenir

- Latence réduite.
- Sans état.
