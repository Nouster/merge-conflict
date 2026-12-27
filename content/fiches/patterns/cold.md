---
mot: "COLD"
titre: "Flux froid"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Chaque abonnement d'un flux froid relance la source."
    reponse: vrai
    explication: "Effets répétés."
    phrase: "À la demande."
  - affirmation: "Un flux froid partage une seule exécution."
    reponse: faux
    explication: "Non."
    phrase: "Croire qu'il a déjà commencé."
---

## Définition

Un flux **froid** ne démarre **qu'à l'abonnement**.

## Analogie

Une vidéo à la demande.

## En Java

```java
class Cold { java.util.function.Supplier<String> lazy = () -> "go";   // rien avant get()
}
```

## Pièges courants

- Croire qu'il a déjà commencé.
- Le relancer sans le savoir.

## À retenir

- À la demande.
- Rejoué.
