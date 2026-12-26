---
mot: "MAKE"
titre: "Fabriquer"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "`make` compare les dates des fichiers."
    reponse: vrai
    explication: "Il évite de tout reconstruire."
    phrase: "Des cibles et des dépendances."
  - affirmation: "`make` ne sert qu'à Java."
    reponse: faux
    explication: "Il est générique."
    phrase: "Oublier la tabulation devant les commandes d'un Makefile."
---

## Définition

`make` est un **outil de build** qui exécute des règles décrites dans un `Makefile`.

## Analogie

Une liste de tâches avec leurs prérequis.

## En Java

```java
class Build {
    void all() { compile(); test(); }   // l'idée d'une cible et ses étapes
    void compile() { }
    void test() { }
}
```

## Pièges courants

- Oublier la tabulation devant les commandes d'un Makefile.
- Croire qu'il est réservé au C.

## À retenir

- Des cibles et des dépendances.
- Il ne refait que le nécessaire.
