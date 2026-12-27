---
mot: "PATH"
titre: "Chemin"
niveau: 3
voir_aussi: ["HANDLE", "LOG", "IDLE"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un chemin fourni par l'utilisateur peut remonter avec `..`."
    reponse: vrai
    explication: "Traversée."
    phrase: "`Path.of`."
  - affirmation: "`Path` vérifie seul la sécurité."
    reponse: faux
    explication: "Il faut contrôler."
    phrase: "Concaténer des chemins à la main."
---

## Définition

`Path` représente un **chemin** de fichier ou de ressource.

## Analogie

Un itinéraire.

## En Java

```java
class Files2 { java.nio.file.Path p = java.nio.file.Path.of("a", "b.txt"); }
```

## Pièges courants

- Concaténer des chemins à la main.
- Accepter des chemins utilisateur sans contrôle.

## À retenir

- `Path.of`.
- Valider.
