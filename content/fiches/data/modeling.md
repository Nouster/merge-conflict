---
mot: MODELING
titre: "Modélisation"
niveau: 1
voir_aussi: [ALGORITHM, PARAMETER]
docs:
  - titre: "Wikipedia – CRISP-DM"
    url: https://en.wikipedia.org/wiki/Cross-industry_standard_process_for_data_mining
defis:
  - affirmation: "Il est utile de comparer son modèle à une référence très simple."
    reponse: vrai
    explication: "On mesure ainsi le gain réel."
    phrase: "On compare toujours à une référence simple."
  - affirmation: "Un bon algorithme compense des données de mauvaise qualité."
    reponse: faux
    explication: "Il apprend leurs défauts."
    phrase: "Négliger les données pour peaufiner l'algorithme : leur qualité limite le résultat."
---

## Définition

La modélisation est **la construction d'une représentation mathématique à partir des données**. On choisit une famille de modèles, on l'entraîne, puis on la compare à d'autres.

## Analogie

Dessiner une carte : on simplifie le terrain pour ne garder que ce qui aide à se diriger.

## En pratique

```python
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import LinearRegression

X, y = [[1], [2], [3]], [2, 4, 6]
for model in (DummyRegressor(), LinearRegression()):  # candidats comparés
    print(model.fit(X, y).score(X, y))
```

## Pièges courants

- Commencer par le modèle le plus complexe : poser d'abord une référence simple.
- Négliger les données pour peaufiner l'algorithme : leur qualité limite le résultat.

## À retenir

- Un modèle simplifie la réalité.
- On compare toujours à une référence simple.
