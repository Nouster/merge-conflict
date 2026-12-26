---
mot: FAILURE
titre: "Échec (failure)"
niveau: 1
voir_aussi: [FAIL, ERROR, REPORT, ASSERTION]
docs:
  - titre: "JUnit – Assertions"
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-assertions
defis:
  - affirmation: "Changer la valeur attendue sans comprendre peut cacher un bug."
    reponse: vrai
    explication: "Il faut d'abord savoir qui a raison."
    phrase: "Modifier la valeur attendue pour faire taire l'échec sans comprendre."
  - affirmation: "Failure et error désignent exactement la même situation."
    reponse: faux
    explication: "Assertion fausse d'un côté, exception inattendue de l'autre."
    phrase: "Traiter failure et error comme la même chose."
---

## Définition

Une failure est **un test dont une assertion s'est révélée fausse**. Les rapports la distinguent d'une error, causée par une exception inattendue.

## Analogie

Une copie avec une mauvaise réponse (failure), contre un stylo qui casse en plein examen (error).

## En pratique

```xml
<testcase name="total">
  <failure message="expected: &lt;4&gt; but was: &lt;5&gt;"/>
</testcase>
```

## Pièges courants

- Traiter failure et error comme la même chose.
- Modifier la valeur attendue pour faire taire l'échec sans comprendre.

## À retenir

- Failure : assertion fausse.
- Lire attendu et obtenu avant de corriger.
