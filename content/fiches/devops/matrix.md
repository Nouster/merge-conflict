---
mot: MATRIX
titre: "Matrice de jobs"
niveau: 2
voir_aussi: [PERMISSIONS, UPLOAD, BOOLEAN]
docs:
  - titre: "GitHub Docs – Matrice de jobs"
    url: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations
defis:
  - affirmation: "Une matrice crée un job par combinaison."
    reponse: vrai
    explication: "Une **matrice** lance le même job pour plusieurs valeurs, comme des versions."
    phrase: "Un job, plusieurs variantes."
  - affirmation: "Une matrice ne consomme qu'un seul job."
    reponse: faux
    explication: "Par défaut, un échec annule les autres."
    phrase: "Chaque combinaison consomme ses propres minutes."
---

## Définition

Une **matrice** lance le même job pour plusieurs valeurs, comme des versions.

## Analogie

Tester une recette dans plusieurs fours.

## En pratique

```yaml
strategy:
  matrix:
    node: [20, 22]   # deux jobs
```

## Pièges courants

- Chaque combinaison consomme ses propres minutes.
- Par défaut, un échec annule les autres.

## À retenir

- Un job, plusieurs variantes.
- Croise les valeurs.
