---
mot: "STRATEGY"
titre: "Stratégie de fusion"
niveau: 2
voir_aussi: [OURS, MERGETOOL]
docs:
  - titre: "Documentation Git – Stratégie de fusion"
    url: https://git-scm.com/docs/git-merge-strategies
defis:
  - affirmation: "`git merge -s ours` garde les deux côtés."
    reponse: faux
    explication: "Il jette les changements de l'autre."
    phrase: "Confondre `-s ours` et `-X ours`."
  - affirmation: "Le choix change la façon de résoudre."
    reponse: vrai
    explication: "`ort` est la stratégie par défaut."
    phrase: "`ort` est la stratégie par défaut."
---

## Définition

La **stratégie** est la **méthode** que Git emploie pour fusionner.

## Analogie

La tactique choisie avant le match.

## En pratique

```bash
git merge -s ort idee
git merge -X theirs idee
```

## Pièges courants

- Confondre `-s ours` et `-X ours`.
- Forcer un côté pour éviter de lire les conflits.

## À retenir

- `ort` est la stratégie par défaut.
- `-X` passe une option à la stratégie.
