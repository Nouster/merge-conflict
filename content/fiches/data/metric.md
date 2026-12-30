---
mot: METRIC
titre: "Métrique (metric)"
niveau: 1
voir_aussi: [BASELINE, FBETA, SILHOUETTE]
docs:
  - titre: "scikit-learn – Évaluation des modèles"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
defis:
  - affirmation: "Une accuracy élevée prouve que le modèle détecte les cas rares."
    reponse: faux
    explication: "Il peut les rater tous."
    phrase: "Se fier à la seule accuracy avec des classes déséquilibrées : regarder aussi le rappel et la précision."
  - affirmation: "Le choix de la métrique dépend des erreurs qui coûtent cher."
    reponse: vrai
    explication: "Elle traduit le besoin."
    phrase: "Une métrique reflète un coût métier."
---

## Définition

Une **metric** (métrique) est un **nombre qui note la qualité des prédictions**. La choisir, c'est décider quelles erreurs comptent.

## Analogie

Au sport, chrono ou style : selon la note choisie, le vainqueur change.

## En pratique

```python
from sklearn.metrics import accuracy_score, recall_score

vrai = [0, 0, 0, 0, 1]
pred = [0, 0, 0, 0, 0]             # ne détecte jamais rien
print(accuracy_score(vrai, pred))  # 0.8 : flatteur
print(recall_score(vrai, pred))    # 0.0 : la réalité
```

## Pièges courants

- Se fier à la seule accuracy avec des classes déséquilibrées : regarder aussi le rappel et la précision.
- Choisir la métrique après avoir vu les résultats : la fixer avant, selon le coût des erreurs.

## À retenir

- Une métrique reflète un coût métier.
- La fixer avant d'entraîner.
