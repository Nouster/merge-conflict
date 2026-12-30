---
mot: FRIEDMAN
titre: "Test de Friedman"
niveau: 3
voir_aussi: [ANOVA, KRUSKAL, MCNEMAR]
docs:
  - titre: "SciPy – friedmanchisquare"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html
defis:
  - affirmation: "Le test de Friedman compare plusieurs traitements mesurés sur les mêmes sujets."
    reponse: vrai
    explication: "Il travaille sur les rangs par bloc."
    phrase: "Il classe les traitements à l'intérieur de chaque bloc, par exemple chaque jeu de données."
  - affirmation: "Un résultat significatif indique quel modèle est le meilleur."
    reponse: faux
    explication: "Il signale seulement qu'une différence existe."
    phrase: "Désigner le vainqueur d'après ce seul test : il faut un post-hoc avec correction."
---

## Définition

Le test de **Friedman** compare **au moins trois traitements appariés, à partir des rangs**. Il classe les traitements à l'intérieur de chaque bloc, par exemple chaque jeu de données.

## Analogie

Plusieurs juges classent les mêmes plats : un plat revient-il trop souvent en tête pour du hasard ?

## En pratique

```python
from scipy.stats import friedmanchisquare

a = [0.81, 0.77, 0.90, 0.68, 0.74]
b = [0.83, 0.79, 0.91, 0.70, 0.75]
c = [0.78, 0.75, 0.88, 0.66, 0.71]
print(friedmanchisquare(a, b, c).pvalue)  # même ordre de jeux
```

## Pièges courants

- Désigner le vainqueur d'après ce seul test : il faut un post-hoc avec correction.
- Mélanger l'ordre des blocs : chaque position doit désigner le même jeu pour tous les modèles.

## À retenir

- Apparié et sur les rangs.
- Alternative à l'ANOVA à mesures répétées.
