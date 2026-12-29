---
mot: KRUSKAL
titre: "Test de Kruskal-Wallis"
niveau: 2
voir_aussi: [ANOVA, TTEST]
docs:
  - titre: "SciPy – kruskal"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.kruskal.html
defis:
  - affirmation: "Kruskal-Wallis travaille sur les rangs des valeurs."
    reponse: vrai
    explication: "Il ignore l'ampleur des écarts."
    phrase: "Le test de **Kruskal**-Wallis compare **plusieurs groupes à partir des rangs** des valeurs."
  - affirmation: "Ce test compare directement les moyennes des groupes."
    reponse: faux
    explication: "Il compare des rangs."
    phrase: "Croire qu'il compare les moyennes : il travaille sur les rangs ; décrire les groupes par leurs médianes et distributions."
---

## Définition

Le test de **Kruskal**-Wallis compare **plusieurs groupes à partir des rangs** des valeurs. C'est l'alternative à l'ANOVA quand la normalité n'est pas crédible.

## Analogie

Juger des équipes d'après l'ordre d'arrivée des coureurs, pas d'après leurs chronos.

## En pratique

```python
from scipy import stats

a = [1, 2, 3, 100]
b = [4, 5, 6, 7]
c = [8, 9, 10, 11]
res = stats.kruskal(a, b, c)  # seul l'ordre des valeurs compte
print(res.statistic, res.pvalue)
```

## Pièges courants

- Croire qu'il compare les moyennes : il travaille sur les rangs ; décrire les groupes par leurs médianes et distributions.
- Croire qu'un résultat significatif désigne le groupe : faire des comparaisons post-hoc corrigées.

## À retenir

- Basé sur les rangs.
- Peu sensible aux valeurs extrêmes.
