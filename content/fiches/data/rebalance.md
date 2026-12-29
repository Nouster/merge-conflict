---
mot: REBALANCE
titre: "Rééquilibrage des classes"
niveau: 2
voir_aussi: [SMOTE, KFOLD]
docs:
  - titre: "imbalanced-learn – Over-sampling"
    url: https://imbalanced-learn.org/stable/over_sampling.html
defis:
  - affirmation: "Le jeu de test doit garder les proportions réelles."
    reponse: vrai
    explication: "On évalue dans les conditions réelles."
    phrase: "ne toucher qu'au train, le test garde les proportions réelles"
  - affirmation: "Rééquilibrer consiste uniquement à ajouter des exemples."
    reponse: faux
    explication: "On peut aussi en retirer."
    phrase: "en retirant des exemples majoritaires, en dupliquant ou en synthétisant des minoritaires"
---

## Définition

Rééquilibrer, c'est **changer la proportion des classes dans les données d'entraînement** pour que la classe rare pèse davantage : en retirant des exemples majoritaires, en dupliquant ou en synthétisant des minoritaires.

## Analogie

Dans un débat où un camp est venu à cent contre cinq, on donne le même temps de parole aux deux.

## En pratique

```python
import pandas as pd

train = pd.DataFrame({"fraude": [0] * 8 + [1] * 2})
rares = train[train["fraude"] == 1]
ajout = rares.sample(6, replace=True, random_state=0)  # duplication
equilibre = pd.concat([train, ajout])
print(equilibre["fraude"].value_counts())
```

## Pièges courants

- Rééquilibrer avant le découpage : ne toucher qu'au train, le test garde les proportions réelles.
- Prendre les probabilités obtenues pour les vraies fréquences : les recalibrer après rééquilibrage.

## À retenir

- Seul le train change.
- Pondérer les classes est une alternative sans toucher aux lignes.
