---
mot: "AOT"
titre: "AOT"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "L'AOT réduit le temps de démarrage."
    reponse: vrai
    explication: "Pas de chauffe."
    phrase: "Démarrage rapide."
  - affirmation: "L'AOT compile pendant l'exécution."
    reponse: faux
    explication: "C'est le JIT."
    phrase: "Croire la réflexion gratuite."
---

## Définition

La compilation **AOT** traduit en code natif **avant l'exécution**.

## Analogie

Traduire un livre avant de le vendre.

## En Java

```java
class Hello {
    static String hi() { return "hi"; }   // compilable en natif par GraalVM
}
```

## Pièges courants

- Croire la réflexion gratuite.
- Attendre le même débit de pointe.

## À retenir

- Démarrage rapide.
- Moins de dynamisme.
