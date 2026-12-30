---
mot: BAGGING
titre: "Bagging"
niveau: 2
voir_aussi: [BOOSTING, OOB, FOREST]
docs:
  - titre: "scikit-learn – Bagging meta-estimator"
    url: https://scikit-learn.org/stable/modules/ensemble.html#bagging-meta-estimator
defis:
  - affirmation: "Le bagging vise surtout à réduire la variance."
    reponse: vrai
    explication: "La moyenne lisse l'instabilité."
    phrase: "Il réduit surtout la variance de modèles instables comme les arbres profonds."
  - affirmation: "Le bagging enchaîne les modèles pour corriger les erreurs."
    reponse: faux
    explication: "C'est le boosting."
    phrase: "Le boosting, lui, enchaîne les modèles pour corriger les erreurs."
---

## Définition

Le bagging **entraîne plusieurs modèles indépendants sur des échantillons tirés avec remise, puis combine leurs réponses**. Il réduit surtout la variance de modèles instables comme les arbres profonds. Le boosting, lui, enchaîne les modèles pour corriger les erreurs.

## Analogie

Demander l'avis de plusieurs médecins qui ont chacun vu des patients différents, puis faire la moyenne.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.ensemble import BaggingClassifier

X, y = make_classification(n_samples=200, random_state=0)
# 50 arbres (modèle par défaut), chacun sur son tirage
modele = BaggingClassifier(n_estimators=50, random_state=0).fit(X, y)
print(modele.score(X, y))
```

## Pièges courants

- Espérer corriger un modèle trop simple : moyenner des modèles biaisés garde le biais, essayer le boosting.
- Croire que chaque tirage contient toutes les lignes : avec remise, certaines se répètent et d'autres manquent.

## À retenir

- En parallèle, tirages avec remise, vote ou moyenne.
- Réduit la variance, peu le biais.
