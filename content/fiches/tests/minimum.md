---
mot: MINIMUM
titre: "Seuil minimum"
niveau: 2
voir_aussi: [COVERAGE, GRADLE, RATIO, BUILD]
docs:
  - titre: "Gradle – JaCoCo plugin"
    url: https://docs.gradle.org/current/userguide/jacoco_plugin.html
defis:
  - affirmation: "Un seuil de couverture atteint ne garantit pas la qualité des tests."
    reponse: vrai
    explication: "La couverture mesure ce qui est exécuté."
    phrase: "Le seuil est un plancher, pas un objectif de qualité."
  - affirmation: "La vérification JaCoCo s'exécute automatiquement avec la tâche `test`."
    reponse: faux
    explication: "Il faut la lancer ou la rattacher à `check`."
    phrase: "Croire que la tâche de vérification s'exécute toute seule avec `test`."
---

## Définition

Le **minimum** d'une règle JaCoCo est **la valeur plancher** exigée, par exemple un ratio de lignes couvertes. En dessous, la tâche de vérification fait échouer le build.

## Analogie

La note éliminatoire d'un examen : au-dessus on passe, sans que cela dise si la copie est brillante.

## En pratique

```text
tasks.jacocoTestCoverageVerification {
    violationRules {
        rule {
            limit { minimum = "0.80".toBigDecimal() } // 80 % au moins
        }
    }
}
```

## Pièges courants

- Viser le seuil avec des tests sans assertion.
- Croire que la tâche de vérification s'exécute toute seule avec `test`.

## À retenir

- Le seuil est un plancher, pas un objectif de qualité.
- Brancher la vérification sur `check`.
