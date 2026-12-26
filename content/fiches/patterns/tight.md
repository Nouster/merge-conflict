---
mot: "TIGHT"
titre: "Couplage fort"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Créer la dépendance dans la classe empêche de la remplacer."
    reponse: vrai
    explication: "On ne peut pas la substituer."
    phrase: "Il rend les tests durs."
  - affirmation: "Le couplage fort facilite les changements."
    reponse: faux
    explication: "Il les complique."
    phrase: "Créer ses dépendances avec `new` dans le métier."
---

## Définition

Un **couplage fort** : deux classes **se connaissent trop** et changent ensemble.

## Analogie

Deux pièces soudées qu'on ne peut plus remplacer.

## En Java

```java
class Db { }
class Orders {
    private final Db db = new Db();   // fort : la classe choisit son détail
}
```

## Pièges courants

- Créer ses dépendances avec `new` dans le métier.
- Croire que toute dépendance est mauvaise.

## À retenir

- Il rend les tests durs.
- L'injection l'allège.
