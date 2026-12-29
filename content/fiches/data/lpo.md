---
mot: LPO
titre: "LPO (Leave-P-Out)"
niveau: 2
voir_aussi: [VALIDATION, KFOLD, OOB]
docs:
  - titre: "scikit-learn – LeavePOut"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.LeavePOut.html
defis:
  - affirmation: "Dans un Leave-P-Out, les jeux de test se recoupent."
    reponse: vrai
    explication: "Une même ligne figure dans plusieurs combinaisons."
    phrase: "Contrairement aux plis d'un K-Fold, ces jeux de test se recoupent, et leur nombre explose."
  - affirmation: "Dans un Leave-P-Out, p désigne le nombre de tours."
    reponse: faux
    explication: "p est la taille du test."
    phrase: "Confondre avec un K-Fold à p plis : ici p est la taille du test, pas le nombre de tours."
---

## Définition

Le Leave-P-Out **teste le modèle sur chaque sous-ensemble possible de p observations** et l'entraîne sur le reste. Contrairement aux plis d'un K-Fold, ces jeux de test se recoupent, et leur nombre explose.

## Analogie

Goûter un menu en retirant à chaque fois une paire de plats différente, jusqu'à avoir essayé toutes les paires.

## En pratique

```python
from sklearn.model_selection import LeavePOut

donnees = [10, 20, 30, 40]
lpo = LeavePOut(p=2)
print(lpo.get_n_splits(donnees))   # 6 : toutes les paires
for train, test in lpo.split(donnees):
    print(train, test)
```

## Pièges courants

- L'utiliser sur un grand jeu de données : le calcul devient impossible, préférer un K-Fold.
- Confondre avec un K-Fold à p plis : ici p est la taille du test, pas le nombre de tours.

## À retenir

- p = taille du test.
- Exhaustif, donc très coûteux.
