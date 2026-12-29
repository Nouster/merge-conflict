---
mot: BONFERRONI
titre: "Correction de Bonferroni"
niveau: 3
voir_aussi: [FDR, PVALUE, TUKEY]
docs:
  - titre: "statsmodels – multipletests"
    url: https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html
defis:
  - affirmation: "La correction divise le seuil par le nombre de tests."
    reponse: vrai
    explication: "Elle borne le risque global de faux positif."
    phrase: "Avec m tests, chacun doit passer le seuil alpha divisé par m."
  - affirmation: "Vingt tests à 5 % gardent un risque global de 5 %."
    reponse: faux
    explication: "Le risque d'au moins un faux positif grimpe fortement."
    phrase: "Lancer beaucoup de tests sans correction : un faux positif devient probable, corrigez le seuil."
---

## Définition

La correction de **Bonferroni** protège **contre les faux positifs quand on multiplie les tests**. Avec m tests, chacun doit passer le seuil alpha divisé par m.

## Analogie

Plus on achète de billets, plus la preuve d'un « don pour la loterie » doit être forte.

## En pratique

```python
from statsmodels.stats.multitest import multipletests

p = [0.01, 0.02, 0.04, 0.30]
rejet, p_corr, _, _ = multipletests(p, method="bonferroni")
print(rejet, p_corr)  # p multipliées par 4, bornées à 1
```

## Pièges courants

- Lancer beaucoup de tests sans correction : un faux positif devient probable, corrigez le seuil.
- L'appliquer à des milliers de tests : elle devient très sévère, envisagez le contrôle du FDR.

## À retenir

- alpha / m.
- Simple mais conservatrice.
