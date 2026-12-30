---
mot: MAXERROR
titre: "Erreur maximale"
niveau: 2
voir_aussi: [MAD, BENCHMARK]
docs:
  - titre: "scikit-learn – max_error"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.max_error.html
defis:
  - affirmation: "Une seule prédiction peut déterminer la max error."
    reponse: vrai
    explication: "Seul le maximum compte."
    phrase: "MAE et RMSE résument tous les écarts ; elle ne garde que le pire."
  - affirmation: "La max error décrit l'erreur habituelle du modèle."
    reponse: faux
    explication: "Elle décrit le pire cas."
    phrase: "La prendre pour une erreur typique : la lire avec la MAE, qui décrit le cas courant."
---

## Définition

La max error est **le plus grand écart absolu entre une prédiction et la valeur réelle**. MAE et RMSE résument tous les écarts ; elle ne garde que le pire.

## Analogie

Un livreur ponctuel en moyenne, jugé sur son retard le plus long.

## En pratique

```python
from sklearn.metrics import max_error, mean_absolute_error

reel = [10, 12, 14, 16]
predit = [11, 12, 13, 26]
print(mean_absolute_error(reel, predit))
print(max_error(reel, predit))  # 10 : une seule ligne décide
```

## Pièges courants

- La prendre pour une erreur typique : la lire avec la MAE, qui décrit le cas courant.
- Comparer des jeux de tailles très différentes : le maximum tend à monter avec le nombre de lignes.

## À retenir

- Le pire cas seulement.
- Utile quand un gros raté coûte cher.
