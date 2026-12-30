---
mot: KBEST
titre: "SelectKBest"
niveau: 3
voir_aussi: [SELECTION, RFE, LEAK]
docs:
  - titre: "scikit-learn – SelectKBest"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.feature_selection.SelectKBest.html
defis:
  - affirmation: "SelectKBest garde les k variables les mieux notées."
    reponse: vrai
    explication: "Chaque variable est notée séparément."
    phrase: "`SelectKBest` **note chaque variable séparément face à la cible et ne garde que les k meilleures**."
  - affirmation: "SelectKBest détecte les variables utiles seulement en combinaison."
    reponse: faux
    explication: "Il les juge une par une."
    phrase: "Attendre qu'il voie les interactions : chaque variable est jugée seule, comparez avec une sélection fondée sur un modèle."
---

## Définition

`SelectKBest` **note chaque variable séparément face à la cible et ne garde que les k meilleures**. C'est un filtre rapide, à placer dans le pipeline pour être réajusté à chaque pli.

## Analogie

Recruter en ne regardant qu'une note par candidat, sans juger l'équipe.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.feature_selection import SelectKBest, f_classif

X, y = make_classification(n_features=10, n_informative=3,
                           random_state=0)
sel = SelectKBest(f_classif, k=3).fit(X, y)
print(sel.get_support(indices=True))
```

## Pièges courants

- Attendre qu'il voie les interactions : chaque variable est jugée seule, comparez avec une sélection fondée sur un modèle.
- Sélectionner sur toutes les données avant de valider : le test fuit, placez l'étape dans un `Pipeline`.

## À retenir

- Un score par variable, k gardées.
- `k` se règle comme un hyperparamètre.
