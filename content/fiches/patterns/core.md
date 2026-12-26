---
mot: "CORE"
titre: "Cœur"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le cœur métier peut se tester sans base réelle."
    reponse: vrai
    explication: "On lui donne un faux stockage."
    phrase: "Le cœur ne dépend pas des détails."
  - affirmation: "Le cœur doit dépendre du framework web."
    reponse: faux
    explication: "Il en est indépendant."
    phrase: "Y importer le web ou la base."
---

## Définition

Le **cœur** (core) contient la **logique métier** sans détails techniques.

## Analogie

Le moteur, séparé de la carrosserie.

## En Java

```java
interface Storage { void save(String s); }   // le cœur définit ce qu'il lui faut
class Core {
    void add(String s, Storage out) { out.save(s.trim()); }
}
```

## Pièges courants

- Y importer le web ou la base.
- Y mettre tout ce qu'on ne sait pas ranger.

## À retenir

- Le cœur ne dépend pas des détails.
- Les détails dépendent de lui.
