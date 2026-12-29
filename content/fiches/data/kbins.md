---
mot: KBINS
titre: "KBinsDiscretizer"
niveau: 2
voir_aussi: [KMEANS, CATEGORY]
docs:
  - titre: "scikit-learn – KBinsDiscretizer"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.KBinsDiscretizer.html
defis:
  - affirmation: "Les bornes des tranches doivent être apprises sur l'entraînement."
    reponse: vrai
    explication: "Sinon des informations du test fuient."
    phrase: "Apprendre les bornes sur tout le jeu : faire `fit` sur l'entraînement seul."
  - affirmation: "La découpe conserve toute la précision des valeurs."
    reponse: faux
    explication: "Des valeurs différentes tombent dans la même tranche."
    phrase: "Les tranches d'âge d'un formulaire : on perd la précision, mais on compare plus facilement des groupes."
---

## Définition

**KBinsDiscretizer** transforme une variable continue en **k intervalles**. Les bornes peuvent être de largeur égale, fondées sur les quantiles ou sur k-means, et sont **apprises sur les données d'entraînement**.

## Analogie

Les tranches d'âge d'un formulaire : on perd la précision, mais on compare plus facilement des groupes.

## En pratique

```python
from sklearn.preprocessing import KBinsDiscretizer

ages = [[18], [22], [35], [47], [81]]
d = KBinsDiscretizer(n_bins=3, encode="ordinal", strategy="uniform")
d.fit_transform(ages)   # numéro de tranche : 0, 1 ou 2
d.bin_edges_            # bornes apprises
```

## Pièges courants

- Apprendre les bornes sur tout le jeu : faire `fit` sur l'entraînement seul.
- Découper par largeur égale des données très asymétriques : essayer `strategy="quantile"`.

## À retenir

- Continu vers intervalles.
- Les bornes s'apprennent comme tout prétraitement.
