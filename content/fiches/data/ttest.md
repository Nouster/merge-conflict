---
mot: TTEST
titre: "T-test"
niveau: 2
voir_aussi: [ANOVA, KRUSKAL]
docs:
  - titre: "SciPy – ttest_ind"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind.html
defis:
  - affirmation: "Le t-test de Welch n'exige pas des variances égales."
    reponse: vrai
    explication: "On l'obtient avec `equal_var=False`."
    phrase: "Welch ne suppose pas des variances égales."
  - affirmation: "Multiplier les t-tests entre cinq groupes est sans risque."
    reponse: faux
    explication: "Chaque test ajoute une chance de faux positif."
    phrase: "Enchaîner les comparaisons deux à deux entre cinq groupes : le risque de fausse découverte s'accumule ; commencer par une ANOVA ou corriger les seuils."
---

## Définition

Un **t-test** évalue si **l'écart entre deux moyennes** est plus grand que ce que le hasard produirait. Au-delà de deux groupes, on passe à l'ANOVA.

## Analogie

Deux boulangers, quelques pains pesés chez chacun : l'écart moyen est-il réel ou dû à la fournée ?

## En pratique

```python
from scipy import stats

a = [12.1, 11.8, 12.4, 12.0, 12.2]
b = [12.9, 13.1, 12.7, 13.0, 12.8]
res = stats.ttest_ind(a, b, equal_var=False)  # version de Welch
print(res.statistic, res.pvalue)
```

## Pièges courants

- Enchaîner les comparaisons deux à deux entre cinq groupes : le risque de fausse découverte s'accumule ; commencer par une ANOVA ou corriger les seuils.
- Utiliser la version pour groupes indépendants sur des mesures avant/après : il faut le test apparié (`ttest_rel`).

## À retenir

- Compare deux moyennes.
- Welch ne suppose pas des variances égales.
- Significatif ne veut pas dire important.
