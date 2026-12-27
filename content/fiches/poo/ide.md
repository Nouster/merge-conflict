---
mot: IDE
titre: "IDE"
niveau: 1
voir_aussi: [DEBUG, JDK, BUILD]
docs:
  - titre: "The jdb Command"
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/jdb.html
defis:
  - affirmation: "IntelliJ IDEA et Eclipse sont des IDE."
    reponse: vrai
    explication: "Ils réunissent les outils de développement."
    phrase: "Éditeur, compilateur et débogueur réunis."
  - affirmation: "Un IDE remplace le JDK."
    reponse: faux
    explication: "Il a besoin d'un JDK pour compiler."
    phrase: "Ne pas savoir compiler sans l'IDE."
---

## Définition

Un IDE est un **logiciel de développement complet** : éditeur, compilation, débogueur, refactorisation.

## Analogie

Un établi avec tous les outils à portée de main.

## En Java

```java
// L'IDE propose, à partir de ce code, de renommer partout :
class Panier { int total; }
```

## Pièges courants

- Ne pas savoir compiler sans l'IDE.
- Accepter les suggestions automatiques sans les relire.

## À retenir

- Éditeur, compilateur et débogueur réunis.
- Il s'appuie sur un JDK.
