---
mot: "CATALOG"
titre: "Catalogue"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Le livre du GoF range ses patrons en trois familles."
    reponse: vrai
    explication: "Création, structure, comportement."
    phrase: "Un catalogue se consulte."
  - affirmation: "Un catalogue impose l'ordre de lecture."
    reponse: faux
    explication: "On le consulte selon le besoin."
    phrase: "Vouloir appliquer tous les patrons du catalogue."
---

## Définition

Un **catalogue** classe des patrons **nommés**, avec leur problème et leur solution.

## Analogie

Un herbier rangé par familles.

## En Java

```java
interface Creational { }      // familles d'un catalogue
interface Structural { }
interface Behavioral { }
```

## Pièges courants

- Vouloir appliquer tous les patrons du catalogue.
- Le lire comme un mode d'emploi à suivre en ordre.

## À retenir

- Un catalogue se consulte.
- Les patrons du GoF forment trois familles.
