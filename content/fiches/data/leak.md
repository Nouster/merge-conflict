---
mot: LEAK
titre: "Leak (fuite de données)"
niveau: 2
voir_aussi: [VALIDATION, BACKTEST, ASSERT]
docs:
  - titre: "scikit-learn – Common pitfalls : data leakage"
    url: https://scikit-learn.org/stable/common_pitfalls.html
defis:
  - affirmation: "Une fuite rend le score mesuré trop optimiste."
    reponse: vrai
    explication: "Le modèle a vu ce qu'il ne devait pas."
    phrase: "Le score mesuré est alors trop beau, et le modèle déçoit en production."
  - affirmation: "Ajuster la normalisation sur toutes les données est sans risque."
    reponse: faux
    explication: "Le test influence l'entraînement."
    phrase: "Ajuster la normalisation sur toutes les données : découper d'abord, ou mettre l'étape dans un pipeline."
---

## Définition

Un *leak* est une **information indisponible au moment de prédire qui a pourtant servi à entraîner**. Le score mesuré est alors trop beau, et le modèle déçoit en production.

## Analogie

Réviser avec le corrigé de l'examen : la note est excellente, le niveau n'a pas bougé.

## En pratique

```python
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X = [[i] for i in range(20)]
y = [0] * 10 + [1] * 10
pipe = make_pipeline(StandardScaler(), LogisticRegression())
# le scaler est ajusté sur chaque pli d'entraînement seulement
print(cross_val_score(pipe, X, y, cv=5).mean())
```

## Pièges courants

- Ajuster la normalisation sur toutes les données : découper d'abord, ou mettre l'étape dans un pipeline.
- Garder une colonne remplie après l'événement à prédire : elle contient la réponse, il faut la retirer.

## À retenir

- Se demander : aurait-on cette valeur au moment de prédire ?
- Un score trop beau se vérifie.
