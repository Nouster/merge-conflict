---
mot: "MATRIX"
titre: "Matrice de jobs"
niveau: 3
voir_aussi: [NEEDS, USES]
docs:
  - titre: "Documentation GitHub – Matrice de jobs"
    url: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations
defis:
  - affirmation: "Une matrice exécute les combinaisons dans un seul job."
    reponse: faux
    explication: "Elle crée plusieurs jobs."
    phrase: "Multiplier les combinaisons sans besoin."
  - affirmation: "`include` ajoute des cas."
    reponse: vrai
    explication: "Un job par combinaison."
    phrase: "Un job par combinaison."
---

## Définition

Une **matrice** **démultiplie un job** selon des combinaisons de valeurs.

## Analogie

Un tableau à double entrée d'essais.

## En pratique

```bash
cat .github/workflows/ci.yml
```

## Pièges courants

- Multiplier les combinaisons sans besoin.
- Oublier que `fail-fast` annule les autres jobs.

## À retenir

- Un job par combinaison.
- `matrix.x` lit la valeur.
