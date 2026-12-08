---
mot: ETAPE
titre: Étape (step)
niveau: 1
voir_aussi: [JOB, PIPELINE, BUILD]
docs:
  - titre: GitHub Docs – GitHub Actions
    url: https://docs.github.com/en/actions
defis:
  - affirmation: "`|| true` peut masquer l'erreur d'une étape."
    reponse: vrai
    explication: "L'échec passe inaperçu."
    phrase: "Masquer une erreur avec `|| true`."
  - affirmation: "Une action tierce s'utilise sans fixer sa version."
    reponse: faux
    explication: "On fixe toujours la version."
    phrase: "Utiliser une action tierce sans fixer sa version."
---

## Définition

Une **étape** (*step*) est une action unitaire d'un job : une commande shell (`run`) ou une action réutilisable (`uses`). Les étapes s'exécutent **dans l'ordre** ; si l'une échoue, les suivantes ne sont pas lancées (sauf avec `if: always()`), et le job échoue.

## Analogie

Les étapes d'une recette : on ne met pas le gâteau au four si la pâte n'a pas pris.

## En pratique

```yaml
steps:
  - name: Récupérer le code
    uses: actions/checkout@v4
  - name: Tests
    run: mvn -B test
  - name: Rapport de tests, même en cas d'échec
    if: always()
    uses: actions/upload-artifact@v4
    with:
      name: rapports
      path: target/surefire-reports
```

## Pièges courants

- Une étape géante de cinquante lignes de shell : impossible de savoir ce qui a échoué.
- Utiliser une action tierce sans fixer sa version.
- Masquer une erreur avec `|| true`.

## À retenir

- `run` pour une commande, `uses` pour une action.
- Dans l'ordre, arrêt au premier échec.
- Des étapes nommées et courtes.
