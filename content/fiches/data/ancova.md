---
mot: ANCOVA
titre: "ANCOVA (analyse de covariance)"
niveau: 2
voir_aussi: [ANOVA, EFFECT]
docs:
  - titre: "statsmodels – ANOVA"
    url: https://www.statsmodels.org/stable/anova.html
defis:
  - affirmation: "La covariable de ce modèle est une variable continue."
    reponse: vrai
    explication: "C'est ce qui le distingue d'une ANOVA simple."
    phrase: "Groupes plus covariable continue."
  - affirmation: "On peut ajuster sans risque sur une variable modifiée par le traitement."
    reponse: faux
    explication: "Cela masque une partie de l'effet."
    phrase: "Ajuster sur une variable modifiée par le traitement : choisir une mesure antérieure."
---

## Définition

L'**ANCOVA** compare des moyennes de groupes **après ajustement sur une covariable continue**. Elle réunit l'ANOVA et la régression linéaire, et peut réduire le bruit.

## Analogie

Comparer deux entraîneurs en tenant compte du niveau de départ de leurs élèves.

## En pratique

```python
import pandas as pd
import statsmodels.formula.api as smf

df = pd.DataFrame({"groupe": list("AAABBB"),
                   "avant": [8, 10, 12, 9, 11, 13],
                   "apres": [10, 13, 14, 14, 15, 18]})
m = smf.ols("apres ~ C(groupe) + avant", data=df).fit()  # avant = covariable
```

## Pièges courants

- Ajuster sur une variable modifiée par le traitement : choisir une mesure antérieure.
- Ignorer des pentes différentes : tester l'interaction entre groupe et covariable.

## À retenir

- Groupes plus covariable continue.
- Vérifier les pentes.
