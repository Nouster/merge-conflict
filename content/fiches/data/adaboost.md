---
mot: ADABOOST
titre: "AdaBoost"
niveau: 1
voir_aussi: [STUMPS, ENSEMBLE]
docs:
  - titre: "scikit-learn – Ensembles (AdaBoost)"
    url: https://scikit-learn.org/stable/modules/ensemble.html
defis:
  - affirmation: "Les modèles d'AdaBoost apprennent indépendamment les uns des autres."
    reponse: faux
    explication: "Ils sont construits à la suite."
    phrase: "Croire les modèles entraînés en parallèle : ils se suivent, chacun corrige les précédents."
  - affirmation: "AdaBoost augmente le poids des exemples mal classés."
    reponse: vrai
    explication: "C'est son mécanisme."
    phrase: "Les erreurs pèsent plus au tour suivant."
---

## Définition

**AdaBoost** enchaîne des modèles simples en **donnant plus de poids aux exemples ratés**. Chaque nouveau venu se concentre ainsi sur ce que les précédents n'ont pas compris.

## Analogie

Un élève qui refait surtout les exercices qu'il a ratés.

## En pratique

```python
from sklearn.ensemble import AdaBoostClassifier

X, y = [[0], [1], [2], [3], [4], [5]], [0, 0, 1, 1, 0, 0]
modele = AdaBoostClassifier(n_estimators=20, random_state=0)
print(modele.fit(X, y).score(X, y))  # 20 petits arbres à la suite
```

## Pièges courants

- Lancer l'algorithme sur des étiquettes pleines d'erreurs : les nettoyer, sinon il s'acharne dessus.
- Croire les modèles entraînés en parallèle : ils se suivent, chacun corrige les précédents.

## À retenir

- Séquentiel : chaque modèle dépend des précédents.
- Les erreurs pèsent plus au tour suivant.
