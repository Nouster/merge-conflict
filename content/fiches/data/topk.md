---
mot: TOPK
titre: "Top-k accuracy"
niveau: 1
voir_aussi: [CLASSIFIER, RECALL]
docs:
  - titre: "scikit-learn – Top-k accuracy"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html#top-k-accuracy-score
defis:
  - affirmation: "Augmenter k ne peut pas faire baisser le score top-k."
    reponse: vrai
    explication: "On accepte plus de propositions."
    phrase: "Plus k est grand, plus c'est facile."
  - affirmation: "Un score top-5 se compare directement à un score top-1."
    reponse: faux
    explication: "Il faut le même k."
    phrase: "Comparer un top-5 à un top-1 : comparer à k égal."
---

## Définition

La métrique top-k compte une réussite si **la bonne classe figure parmi les k mieux notées**. Elle est utile quand il y a beaucoup de classes proches.

## Analogie

Un moteur de recherche : on est content si le bon résultat est dans les premiers.

## En pratique

```python
from sklearn.metrics import top_k_accuracy_score

y_true = [0, 1, 2]
scores = [[0.5, 0.3, 0.2], [0.6, 0.3, 0.1], [0.5, 0.4, 0.1]]
print(top_k_accuracy_score(y_true, scores, k=2))  # 2 essais
```

## Pièges courants

- Comparer un top-5 à un top-1 : comparer à k égal.
- Prendre un k proche du nombre de classes : le score devient flatteur et inutile.

## À retenir

- Il faut des scores, pas une seule classe.
- Plus k est grand, plus c'est facile.
