---
mot: "ENV"
titre: "Variable d'environnement"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La même image tourne partout avec des variables différentes."
    reponse: vrai
    explication: "Facteur III."
    phrase: "Au démarrage."
  - affirmation: "Les variables sont figées dans le code."
    reponse: faux
    explication: "Non."
    phrase: "Y mettre des secrets en clair dans le dépôt."
---

## Définition

Les **variables d'environnement** donnent la **configuration** au processus.

## Analogie

Les consignes affichées à l'entrée.

## En Java

```java
class Cfg { String url = System.getenv("DB_URL"); }
```

## Pièges courants

- Y mettre des secrets en clair dans le dépôt.
- Lire partout en direct.

## À retenir

- Au démarrage.
- Une valeur par environnement.
