---
mot: REPORT
titre: "Rapport"
niveau: 3
voir_aussi: [PASS, SHELL, TEST]
docs:
  - titre: "GitHub Docs – Rapport"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
defis:
  - affirmation: "`if: always()` garde le rapport même après un échec."
    reponse: vrai
    explication: "On le conserve en artefact."
    phrase: "Résultats lisibles."
  - affirmation: "Le rapport n'est utile que si les tests réussissent."
    reponse: faux
    explication: "Un rapport que personne n'ouvre ne sert à rien."
    phrase: "Publier le rapport seulement en cas de succès le perd quand on en a besoin."
---

## Définition

Un **rapport** résume les résultats d'un run : tests, couverture, analyse. On le conserve en artefact.

## Analogie

Le compte rendu de contrôle qualité.

## En pratique

```yaml
- uses: actions/upload-artifact@v4
  if: always()        # même si les tests échouent
  with:
    path: target/surefire-reports
```

## Pièges courants

- Publier le rapport seulement en cas de succès le perd quand on en a besoin.
- Un rapport que personne n'ouvre ne sert à rien.

## À retenir

- Résultats lisibles.
- Gardé même en échec.
