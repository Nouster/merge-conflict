---
mot: YEOJOHNSON
titre: "Yeo-Johnson"
niveau: 2
voir_aussi: [SCALER, NORMALIZE, NORMAL]
docs:
  - titre: "scikit-learn – Mapping to a Gaussian distribution"
    url: https://scikit-learn.org/stable/modules/preprocessing.html#mapping-to-a-gaussian-distribution
defis:
  - affirmation: "Yeo-Johnson s'applique à des valeurs négatives."
    reponse: vrai
    explication: "C'est son avantage sur Box-Cox."
    phrase: "Elle fonctionne aussi avec des valeurs nulles ou négatives, là où Box-Cox exige des valeurs strictement positives."
  - affirmation: "Cette transformation rend toute variable parfaitement gaussienne."
    reponse: faux
    explication: "Elle ne fait qu'en approcher."
    phrase: "Espérer une gaussienne parfaite : une variable à deux bosses le reste, vérifier avec un histogramme."
---

## Définition

La transformation de Yeo-Johnson **rend une distribution asymétrique plus proche d'une gaussienne**, avec un paramètre appris sur les données. Elle fonctionne aussi avec des valeurs nulles ou négatives, là où Box-Cox exige des valeurs strictement positives.

## Analogie

Un réglage de gamma sur une photo : on étire les zones tassées et on resserre les zones étirées.

## En pratique

```python
from sklearn.preprocessing import PowerTransformer

X = [[-2.0], [0.0], [1.0], [3.0], [40.0]]
pt = PowerTransformer(method="yeo-johnson")   # négatifs acceptés
print(pt.fit_transform(X))
print(pt.lambdas_)                            # paramètre appris
```

## Pièges courants

- Ajuster la transformation sur tout le jeu : l'apprendre sur l'entraînement, puis l'appliquer au test.
- Espérer une gaussienne parfaite : une variable à deux bosses le reste, vérifier avec un histogramme.

## À retenir

- Réduit l'asymétrie.
- Zéros et négatifs acceptés.
