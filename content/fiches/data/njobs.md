---
mot: NJOBS
titre: n_jobs (travaux en parallèle)
niveau: 3
voir_aussi: [CORE, SWEEP, KFOLD]
docs:
  - titre: scikit-learn – Parallelism
    url: https://scikit-learn.org/stable/computing/parallelism.html
defis:
  - affirmation: "Avec `n_jobs=-1`, joblib utilise tous les processeurs disponibles."
    reponse: vrai
    explication: "C'est la convention."
    phrase: "`-1` signifie tous les cœurs."
  - affirmation: "Augmenter `n_jobs` accélère toujours le calcul."
    reponse: faux
    explication: "La surcharge peut ralentir."
    phrase: "Cumuler `n_jobs=-1` dans la recherche et dans le modèle : les cœurs sont sursouscrits, paralléliser un seul niveau."
---

## Définition

`n_jobs` fixe **le nombre de tâches lancées en parallèle** dans scikit-learn et joblib : plis, arbres ou combinaisons de réglages. La valeur `-1` utilise tous les processeurs.

## Analogie

Le nombre de caisses ouvertes : au-delà de la place disponible, on se gêne.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score

X, y = load_iris(return_X_y=True)
foret = RandomForestClassifier(n_estimators=20, n_jobs=1)
# un seul niveau parallèle : les plis
print(cross_val_score(foret, X, y, cv=3, n_jobs=2).mean())
```

## Pièges courants

- Cumuler `n_jobs=-1` dans la recherche et dans le modèle : les cœurs sont sursouscrits, paralléliser un seul niveau.
- Mettre `-1` dans un conteneur limité sans vérifier : le nombre détecté peut dépasser le quota, fixer la valeur.

## À retenir

- `-1` signifie tous les cœurs.
- La mémoire croît souvent avec le nombre de processus.
