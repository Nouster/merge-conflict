---
mot: EVS
titre: "EVS (variance expliquée)"
niveau: 1
voir_aussi: [VARIANCE, RESIDUALS]
docs:
  - titre: "scikit-learn – explained_variance_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.explained_variance_score.html
defis:
  - affirmation: "Variance expliquée et R² donnent toujours la même valeur."
    reponse: faux
    explication: "Un biais les sépare."
    phrase: "Le confondre avec le R² : ils ne coïncident que si l'erreur moyenne est nulle."
  - affirmation: "Un modèle décalé d'une constante peut obtenir un score de variance expliquée de 1."
    reponse: vrai
    explication: "La variance de l'erreur est alors nulle."
    phrase: "Aveugle à un biais constant."
---

## Définition

L'**explained variance score** mesure **la part des variations de la cible que le modèle reproduit**. Il ignore un décalage constant, contrairement au R².

## Analogie

Un thermomètre qui suit toutes les variations mais affiche toujours 5 degrés de trop.

## En pratique

```python
from sklearn.metrics import explained_variance_score, r2_score

reel, predit = [1, 2, 3], [11, 12, 13]  # décalé de 10
print(explained_variance_score(reel, predit))  # 1.0
print(r2_score(reel, predit))                  # très négatif
```

## Pièges courants

- Conclure qu'un score de 1 signifie zéro erreur : vérifier aussi le biais.
- Le confondre avec le R² : ils ne coïncident que si l'erreur moyenne est nulle.

## À retenir

- 1 est le maximum.
- Aveugle à un biais constant.
