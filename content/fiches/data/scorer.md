---
mot: SCORER
titre: "scorer"
niveau: 3
voir_aussi: [ESTIMATOR, PRECISION, RFECV]
docs:
  - titre: "scikit-learn – The scoring parameter"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
  - titre: "scikit-learn – make_scorer"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.make_scorer.html
defis:
  - affirmation: "Un scorer s'appelle avec un modèle, des données et les réponses attendues."
    reponse: vrai
    explication: "Il fait lui-même les prédictions."
    phrase: "Un scorer est **une fonction `scorer(modele, X, y)` qui note un modèle, plus grand signifiant toujours meilleur**."
  - affirmation: "On passe directement une métrique `f(y, p)` à `scoring`."
    reponse: faux
    explication: "Il faut un scorer."
    phrase: "Passer une métrique `f(y, p)` à `scoring` : l'envelopper avec `make_scorer`."
---

## Définition

Un scorer est **une fonction `scorer(modele, X, y)` qui note un modèle, plus grand signifiant toujours meilleur**. Il permet de brancher un critère métier sur la recherche d'hyperparamètres.

## Analogie

Un arbitre avec son barème : il regarde le candidat jouer et rend une note.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, make_scorer
from sklearn.model_selection import cross_val_score

def gain(y, p):
    tn, fp, fn, tp = confusion_matrix(y, p).ravel()
    return 100 * tp - 10 * fp   # barème métier

X, y = make_classification(random_state=0)
scorer = make_scorer(gain)      # métrique -> scorer
print(cross_val_score(LogisticRegression(), X, y, scoring=scorer))
```

## Pièges courants

- Passer une métrique `f(y, p)` à `scoring` : l'envelopper avec `make_scorer`.
- Lire un score négatif comme un bug : les pertes sont prises avec le signe moins.

## À retenir

- Signature (modèle, X, y).
- Plus grand = meilleur.
