---
mot: UNSEEN
titre: "Données jamais vues"
niveau: 1
voir_aussi: [DATASET, OVERFIT]
docs:
  - titre: "scikit-learn – Cross-validation"
    url: https://scikit-learn.org/stable/modules/cross_validation.html
defis:
  - affirmation: "On peut régler le modèle cent fois sur le jeu de test sans fausser le score final."
    reponse: faux
    explication: "Le test finit par être appris indirectement."
    phrase: "Régler le modèle en regardant le score de test : réserver un jeu de validation pour les réglages."
  - affirmation: "Seules des données jamais vues montrent si un modèle généralise."
    reponse: vrai
    explication: "Les autres peuvent avoir été mémorisées."
    phrase: "Jamais vu = vrai test de généralisation."
---

## Définition

Les données **unseen** sont celles que le modèle **n'a jamais vues pendant l'apprentissage**. Elles seules montrent s'il généralise au lieu de réciter.

## Analogie

Un sujet d'examen différent des exercices corrigés en classe.

## En pratique

```python
from sklearn.model_selection import train_test_split

X, y = [[i] for i in range(10)], [0, 1] * 5
X_train, X_test, y_train, y_test = train_test_split(
    X, y, random_state=0)  # X_test reste caché jusqu'à la fin
print(len(X_train), len(X_test))
```

## Pièges courants

- Régler le modèle en regardant le score de test : réserver un jeu de validation pour les réglages.
- Calculer la moyenne de normalisation sur toutes les données : la calculer sur l'entraînement seul.

## À retenir

- Jamais vu = vrai test de généralisation.
- Le jeu de test ne sert qu'à la fin.
