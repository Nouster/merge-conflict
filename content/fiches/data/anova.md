---
mot: ANOVA
titre: "ANOVA"
niveau: 2
voir_aussi: [TTEST, KRUSKAL]
docs:
  - titre: "SciPy – f_oneway"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.f_oneway.html
defis:
  - affirmation: "Une ANOVA significative n'indique pas quel groupe diffère."
    reponse: vrai
    explication: "Un test post-hoc est nécessaire."
    phrase: "Elle dit qu'un écart existe, pas où il se trouve."
  - affirmation: "L'ANOVA désigne à elle seule le groupe qui se distingue."
    reponse: faux
    explication: "Elle ne donne qu'un verdict global."
    phrase: "Conclure qu'un résultat significatif désigne le groupe différent : il faut un test post-hoc, comme Tukey."
---

## Définition

L'**ANOVA** teste si **les moyennes de plusieurs groupes sont toutes égales**, en comparant la variation entre groupes à la variation à l'intérieur. Elle dit qu'un écart existe, pas où il se trouve.

## Analogie

Plusieurs classes passent le même examen : les écarts entre classes dépassent-ils ceux entre élèves ?

## En pratique

```python
from scipy import stats

a = [5, 6, 7, 6]
b = [8, 9, 7, 8]
c = [5, 5, 6, 7]
res = stats.f_oneway(a, b, c)  # un seul test pour trois groupes
print(res.statistic, res.pvalue)
```

## Pièges courants

- Conclure qu'un résultat significatif désigne le groupe différent : il faut un test post-hoc, comme Tukey.
- Ignorer des variances très inégales : le résultat devient douteux ; vérifier avant ou changer de test.

## À retenir

- Un test global sur les moyennes.
- Variance entre contre variance interne.
