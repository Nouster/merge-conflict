---
mot: CATALOGUE
titre: Catalogue de patrons
niveau: 1
voir_aussi: [GOF, PATRON, INTENTION]
docs:
  - titre: Refactoring.Guru – Catalogue des patrons
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le catalogue du GoF contient tous les patrons qui existent."
    reponse: faux
    explication: "Il en contient 23 ; beaucoup d'autres ont été décrits depuis."
    phrase: "Le GoF en décrit 23 ; il en existe beaucoup d'autres."
  - affirmation: "Dans un catalogue, chaque patron est décrit avec les mêmes rubriques."
    reponse: vrai
    explication: "Intention, motivation, structure, conséquences…"
    phrase: "Dans un catalogue, chaque patron est décrit avec les mêmes rubriques."
---

## Définition

Un **catalogue** de patrons les range et les décrit tous **de la même façon** : nom, intention, problème, solution, conséquences, exemples. Le livre du GoF en est un, avec 23 patrons en trois familles.

## Analogie

Un guide des champignons : chaque espèce a sa fiche, toujours dans le même ordre.

## En Java

```java
// Les trois familles du catalogue du GoF, sous forme d'énumération
enum Famille { CREATION, STRUCTURE, COMPORTEMENT }

record Patron(String nom, Famille famille, String intention) {}

class Catalogue {
    static final Patron[] EXEMPLES = {
        new Patron("Fabrique", Famille.CREATION, "créer sans nommer la classe"),
        new Patron("Adaptateur", Famille.STRUCTURE, "traduire une interface"),
        new Patron("Observateur", Famille.COMPORTEMENT, "prévenir des abonnés")
    };
}
```

## Pièges courants

- Lire un catalogue d'un bout à l'autre pour tout appliquer.
- Croire que les 23 patrons du GoF sont les seuls.

## À retenir

- Dans un catalogue, chaque patron est décrit avec les mêmes rubriques.
- Le GoF en décrit 23 ; il en existe beaucoup d'autres.
