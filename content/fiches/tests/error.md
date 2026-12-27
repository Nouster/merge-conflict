---
mot: ERROR
titre: "Error (erreur)"
niveau: 1
voir_aussi: [FAILURE, CRASH, STACKTRACE]
docs:
  - titre: "JUnit 5 – Guide utilisateur"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "La pile d'appels indique où l'exception est née."
    reponse: vrai
    explication: "La stack trace donne la ligne d'origine."
    phrase: "La pile d'appels indique où l'exception est née."
  - affirmation: "Quand un test signale une error, l'assertion est forcément fausse."
    reponse: faux
    explication: "Le test a pu planter avant de l'atteindre."
    phrase: "Croire qu'une error vient forcément d'une assertion fausse : le test a pu planter avant."
---

## Définition

Dans un rapport de tests, une **error** est une **exception imprévue** qui interrompt le test. Elle se distingue de la failure, où une assertion trouve un résultat différent de l'attendu.

## Analogie

Un examen : répondre faux est un échec, voir la salle inondée avant de répondre est une erreur.

## En pratique

```text
Tests run: 3, Failures: 1, Errors: 1, Skipped: 0

Failure : expected: <4> but was: <5>     (assertion fausse)
Error   : java.lang.NullPointerException (exception imprévue)
```

## Pièges courants

- Croire qu'une error vient forcément d'une assertion fausse : le test a pu planter avant.
- Ne lire que la première ligne du message sans regarder la pile d'appels.

## À retenir

- Error = imprévu, failure = assertion fausse.
- La pile d'appels indique où l'exception est née.
