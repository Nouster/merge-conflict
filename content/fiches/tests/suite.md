---
mot: SUITE
titre: Suite de tests
niveau: 1
voir_aussi: [ETIQUETTE, RAPPORT, UNITAIRE]
docs:
  - titre: JUnit 5 – Suites
    url: https://junit.org/junit5/docs/current/user-guide/#junit-platform-suite-engine
defis:
  - affirmation: "Une suite de tests doit lancer ses tests dans un ordre précis."
    reponse: faux
    explication: "Chaque test doit pouvoir tourner seul, dans n'importe quel ordre."
    phrase: "Chaque test doit pouvoir tourner seul, dans n'importe quel ordre."
  - affirmation: "Une suite regroupe des tests lancés ensemble."
    reponse: vrai
    explication: "Ceux d'une classe, d'un paquet ou de tout le projet."
    phrase: "Une suite regroupe des tests lancés ensemble."
---

## Définition

Une **suite** de tests est un **ensemble de tests lancés ensemble** : ceux d'une classe, d'un paquet, d'une étiquette ou de tout le projet. `mvn test` lance la suite complète ; on peut aussi en définir de plus petites.

## Analogie

Une playlist : des morceaux joués à la suite, dans un ordre qui ne devrait pas compter.

## En pratique

```bash
# Toute la suite du projet
mvn test
# Une suite plus petite : une seule classe, ou une étiquette
mvn test -Dtest=PanierTest
mvn test -Dgroups=rapide
```

## Pièges courants

- Faire dépendre un test du précédent : la suite casse si l'ordre change.
- Laisser la suite devenir si lente que personne ne la lance.

## À retenir

- Une suite regroupe des tests lancés ensemble.
- Chaque test doit pouvoir tourner seul, dans n'importe quel ordre.
