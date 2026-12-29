---
mot: UNDERFIT
titre: "Underfit (sous-apprentissage)"
niveau: 1
voir_aussi: [OVERFIT, VARIANCE, BASELINE]
docs:
  - titre: "scikit-learn – Courbes d'apprentissage"
    url: https://scikit-learn.org/stable/modules/learning_curve.html
defis:
  - affirmation: "Ajouter des données corrige toujours un modèle trop simple."
    reponse: faux
    explication: "Sa forme reste trop limitée."
    phrase: "Ajouter des données à un modèle trop simple : enrichir le modèle ou ses variables."
  - affirmation: "Un modèle sous-entraîné ou trop simple rate aussi les données d'entraînement."
    reponse: vrai
    explication: "Il n'a pas saisi la tendance."
    phrase: "Mauvais à l'entraînement et au test."
---

## Définition

Un modèle **underfit** quand il est **trop simple pour capter la tendance**. Il se trompe déjà sur les données d'entraînement.

## Analogie

Résumer un roman en un seul mot : l'essentiel disparaît.

## En pratique

```python
from sklearn.linear_model import LinearRegression

X = [[-2], [-1], [0], [1], [2]]
y = [4, 1, 0, 1, 4]                 # une parabole
droite = LinearRegression().fit(X, y)
print(droite.score(X, y))           # 0.0 : la droite ne capte rien
```

## Pièges courants

- Ajouter des données à un modèle trop simple : enrichir le modèle ou ses variables.
- Régulariser très fort par prudence : trop de pénalité écrase le modèle.

## À retenir

- Mauvais à l'entraînement et au test.
- Remède : plus de complexité.
