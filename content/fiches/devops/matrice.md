---
mot: MATRICE
titre: Matrice (strategy.matrix)
niveau: 1
voir_aussi: [JOB, RUNSON, SETUPJAVA]
docs:
  - titre: GitHub Docs – Running variations of jobs in a workflow
    url: https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/running-variations-of-jobs-in-a-workflow
defis:
  - affirmation: "Une matrice `java: [17, 21]` × `os: [ubuntu, windows]` lance deux jobs."
    reponse: faux
    explication: "Elle en lance quatre : toutes les combinaisons."
    phrase: "Une matrice lance toutes les combinaisons de ses valeurs."
  - affirmation: "`fail-fast: false` laisse finir les autres combinaisons après un échec."
    reponse: vrai
    explication: "On voit ainsi tout ce qui casse."
    phrase: "`fail-fast: false` laisse finir les autres combinaisons après un échec."
---

## Définition

Une **matrice** rejoue le même job pour **chaque combinaison** de valeurs : plusieurs versions de Java, plusieurs systèmes. On lit la valeur courante avec `${{ matrix.java }}`.

## Analogie

Goûter un plat avec chaque vin de la carte : chaque couple est une dégustation.

## En pratique

```yaml
jobs:
  test:
    strategy:
      matrix:
        java: [17, 21]
    runs-on: ubuntu-latest
    steps:
      - run: echo "Java ${{ matrix.java }}"
```

## Pièges courants

- Multiplier les axes sans réfléchir : 3 × 3 × 3, c'est 27 jobs à payer.
- Oublier que par défaut, un échec annule les autres combinaisons.

## À retenir

- Une matrice lance toutes les combinaisons de ses valeurs.
- `fail-fast: false` laisse finir les autres combinaisons après un échec.
