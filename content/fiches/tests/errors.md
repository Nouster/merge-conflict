---
mot: ERRORS
titre: "Errors (rapport de tests)"
niveau: 2
voir_aussi: [FAILURE, ASSERTION, REPORT, STACKTRACE]
docs:
  - titre: "Maven Surefire Plugin"
    url: https://maven.apache.org/surefire/maven-surefire-plugin/
defis:
  - affirmation: "Un test peut planter avant d'atteindre son assertion."
    reponse: vrai
    explication: "L'exception interrompt la méthode."
    phrase: "Chercher une assertion fausse alors que le test a planté avant de l'atteindre."
  - affirmation: "Une erreur laisse le build réussir, contrairement à un échec."
    reponse: faux
    explication: "Les deux font échouer le build."
    phrase: "Croire qu'une erreur est moins grave qu'un échec : les deux font échouer le build."
---

## Définition

Dans un rapport Surefire, `Errors` compte les tests interrompus par **une exception imprévue**. Les assertions non satisfaites sont rangées à part, sous `Failures`.

## Analogie

À un examen de conduite, rater un créneau est un échec ; la panne du moteur est un incident qui empêche de juger.

## En pratique

```text
[INFO] Running com.exemple.PanierTest
[ERROR] Tests run: 3, Failures: 1, Errors: 1, Skipped: 0

PanierTest.total:12 expected: <30> but was: <20>      # Failure
PanierTest.vider:21 » NullPointer                     # Error
```

## Pièges courants

- Chercher une assertion fausse alors que le test a planté avant de l'atteindre.
- Croire qu'une erreur est moins grave qu'un échec : les deux font échouer le build.

## À retenir

- `Failures` : assertion fausse ; `Errors` : exception imprévue.
- La trace de pile indique où l'exception est née.
