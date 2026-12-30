---
mot: VARIANCE
titre: VARIANCE (variance)
niveau: 3
voir_aussi: [AVERAGE, MEDIAN, STDDEV]
docs:
  - titre: Documentation PostgreSQL – Fonctions d'agrégat
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "VARIANCE() donne le même résultat dans tous les SGBD."
    reponse: faux
    explication: "PostgreSQL calcule la variance d'échantillon, MySQL celle de population."
    phrase: "Le même nom ne donne pas toujours le même résultat : diviser par n-1 (échantillon) ou par n (population) selon le SGBD."
  - affirmation: "Quelques valeurs extrêmes gonflent la variance."
    reponse: vrai
    explication: "La moyenne seule ne montre pas cet étalement."
    phrase: "Quelques valeurs extrêmes gonflent la variance : la moyenne seule cache cet écart."
---

## Définition

La **variance** mesure la dispersion des valeurs autour de leur moyenne. C'est le carré de l'écart type, donc elle s'exprime dans une unité au carré (ici des millisecondes au carré).

## Analogie

Deux équipes de coureurs ayant le même temps moyen : l'équipe dont les temps s'étalent davantage a une variance plus grande.

## En pratique

```text
-- PostgreSQL : variance d'échantillon (équivalent de VAR_SAMP)
SELECT variance(temps_ms) FROM requete;

-- MySQL : VARIANCE() calcule la variance de population (VAR_POP)
SELECT VARIANCE(temps_ms) FROM requete;
```

## Pièges courants

- Le même nom ne donne pas toujours le même résultat : diviser par n-1 (échantillon) ou par n (population) selon le SGBD.
- Quelques valeurs extrêmes gonflent la variance : la moyenne seule cache cet écart.

## À retenir

- Variance = écart type au carré.
- Unités au carré : l'écart type est plus facile à lire.
- Vérifier la définition de la fonction dans le SGBD utilisé.
