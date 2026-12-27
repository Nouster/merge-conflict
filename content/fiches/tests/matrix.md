---
mot: MATRIX
titre: "Matrice de build"
niveau: 3
voir_aussi: [PIPELINE, BUILD, FORK]
docs:
  - titre: "GitHub Docs – Matrix"
    url: https://docs.github.com/en/actions/using-jobs/using-a-matrix-for-your-jobs
defis:
  - affirmation: "Deux systèmes et deux versions de Java donnent quatre jobs."
    reponse: vrai
    explication: "Un par combinaison."
    phrase: "Un job par combinaison."
  - affirmation: "Par défaut, l'échec d'une combinaison laisse toujours les autres finir."
    reponse: faux
    explication: "`fail-fast` les annule."
    phrase: "Oublier `fail-fast: false` quand on veut voir toutes les combinaisons."
---

## Définition

Une **matrice** lance **le même job pour chaque combinaison de valeurs** : versions de Java, systèmes, navigateurs. Une seule définition couvre plusieurs environnements.

## Analogie

Un tableau à double entrée : une case, un essai.

## En pratique

```yaml
strategy:
  fail-fast: false
  matrix:
    os: [ubuntu-latest, windows-latest]
    java: [17, 21]
runs-on: ${{ matrix.os }}
```

## Pièges courants

- Multiplier les axes sans compter les jobs que cela crée.
- Oublier `fail-fast: false` quand on veut voir toutes les combinaisons.

## À retenir

- Un job par combinaison.
- `exclude` et `include` ajustent la liste.
