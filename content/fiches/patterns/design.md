---
mot: "DESIGN"
titre: "Conception"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "La conception d'un logiciel se poursuit pendant le développement."
    reponse: vrai
    explication: "Le code l'affine."
    phrase: "La conception évolue."
  - affirmation: "La conception se termine avant la première ligne de code."
    reponse: faux
    explication: "Elle continue."
    phrase: "La figer avant de coder."
---

## Définition

La **conception** (design) décide **comment le code est structuré** pour répondre au besoin.

## Analogie

Le plan d'une cuisine avant les travaux.

## En Java

```java
interface Storage { void save(String s); }   // choix de conception : une abstraction
```

## Pièges courants

- La figer avant de coder.
- La confondre avec l'apparence graphique.

## À retenir

- La conception évolue.
- Elle vise les changements probables.
