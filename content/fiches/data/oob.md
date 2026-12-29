---
mot: OOB
titre: "OOB (out-of-bag)"
niveau: 2
voir_aussi: [BAGGING, FOREST, VALIDATION]
docs:
  - titre: "scikit-learn – OOB errors for Random Forests"
    url: https://scikit-learn.org/stable/auto_examples/ensemble/plot_ensemble_oob.html
defis:
  - affirmation: "Le score OOB évite de réserver un jeu de validation."
    reponse: vrai
    explication: "Les lignes non tirées jouent ce rôle."
    phrase: "En faisant prédire chaque ligne par les seuls arbres qui ne l'ont pas vue, on estime la performance sans réserver de données de validation."
  - affirmation: "Le score OOB existe même sans tirage des lignes."
    reponse: faux
    explication: "Sans tirage, rien n'est laissé de côté."
    phrase: "Demander ce score avec `bootstrap=False` : sans tirage, aucune ligne n'est laissée de côté."
---

## Définition

OOB, pour *out-of-bag*, désigne les **lignes absentes du tirage d'un arbre**. En faisant prédire chaque ligne par les seuls arbres qui ne l'ont pas vue, on estime la performance sans réserver de données de validation.

## Analogie

Faire corriger chaque exercice par les élèves qui ne l'ont pas préparé.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier

X, y = make_classification(n_samples=300, random_state=0)
foret = RandomForestClassifier(oob_score=True, random_state=0)
foret.fit(X, y)
print(foret.oob_score_)   # jugé sur les lignes non tirées
```

## Pièges courants

- Demander ce score avec `bootstrap=False` : sans tirage, aucune ligne n'est laissée de côté.
- Utiliser très peu d'arbres : certaines lignes ne sont jamais à l'écart, augmenter `n_estimators`.

## À retenir

- Non tirée : sert à juger.
- Propre aux méthodes à tirage avec remise.
