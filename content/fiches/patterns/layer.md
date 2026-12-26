---
mot: "LAYER"
titre: "Couche"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "STACK"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une couche métier peut être testée sans l'écran."
    reponse: vrai
    explication: "Elle ne le connaît pas."
    phrase: "Les dépendances vont dans un seul sens."
  - affirmation: "La couche données appelle la présentation."
    reponse: faux
    explication: "La dépendance va dans l'autre sens."
    phrase: "Sauter une couche pour aller plus vite."
---

## Définition

Une **couche** regroupe du code de même niveau et ne parle qu'à ses **voisines**.

## Analogie

Les étages d'un immeuble reliés par un seul escalier.

## En Java

```java
interface Repository { String load(long id); }   // couche données
class Service {                                  // couche métier
    private final Repository repo;
    Service(Repository repo) { this.repo = repo; }
}
```

## Pièges courants

- Sauter une couche pour aller plus vite.
- Faire dépendre la couche basse de la couche haute.

## À retenir

- Les dépendances vont dans un seul sens.
- Chaque couche a un rôle.
