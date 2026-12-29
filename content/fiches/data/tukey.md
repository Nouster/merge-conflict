---
mot: TUKEY
titre: "Test de Tukey (HSD)"
niveau: 2
voir_aussi: [PVALUE, ANCOVA, IQR]
docs:
  - titre: "SciPy – scipy.stats.tukey_hsd"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.tukey_hsd.html
defis:
  - affirmation: "Le test compare les groupes deux à deux."
    reponse: vrai
    explication: "Chaque paire reçoit sa p-value."
    phrase: "Comparaisons deux à deux."
  - affirmation: "Enchaîner des tests t non corrigés est équivalent."
    reponse: faux
    explication: "Le risque de faux positifs s'accumule."
    phrase: "Enchaîner des tests t sans correction : utiliser une méthode de comparaisons multiples."
---

## Définition

Le test HSD de **Tukey** compare **toutes les paires de moyennes** en **contrôlant le risque global de faux positifs**. Il précise quels groupes diffèrent après une comparaison d'ensemble.

## Analogie

Après avoir appris qu'un des coureurs se détache, on les compare deux à deux, avec un arbitre plus exigeant à mesure que les duels se multiplient.

## En pratique

```python
from scipy import stats

a = [12, 13, 11, 12]
b = [12, 14, 12, 13]
c = [18, 19, 17, 18]
res = stats.tukey_hsd(a, b, c)
res.pvalue   # matrice des p-values par paire
```

## Pièges courants

- Enchaîner des tests t sans correction : utiliser une méthode de comparaisons multiples.
- L'appliquer à des variances très différentes : envisager la variante de Games-Howell.

## À retenir

- Comparaisons deux à deux.
- Risque global maîtrisé.
