---
mot: STEPS
titre: "steps (étapes d'un Pipeline)"
niveau: 3
voir_aussi: [ESTIMATOR, SCORER]
docs:
  - titre: "scikit-learn – Pipeline"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html
defis:
  - affirmation: "Un Pipeline reçoit une liste de couples nom et objet."
    reponse: vrai
    explication: "L'ordre de la liste est l'ordre d'exécution."
    phrase: "Les `steps` sont **la liste ordonnée des couples (nom, objet) qu'un Pipeline enchaîne**."
  - affirmation: "On peut ajuster le scaler avant la validation croisée sans conséquence."
    reponse: faux
    explication: "Les données de validation fuient."
    phrase: "Ajuster le scaler avant la validation croisée : le mettre dans le Pipeline pour éviter la fuite."
---

## Définition

Les `steps` sont **la liste ordonnée des couples (nom, objet) qu'un Pipeline enchaîne**. Les étapes intermédiaires transforment, la dernière peut être un modèle.

## Analogie

Une chaîne de montage : chaque poste a un nom et passe la pièce au suivant.

## En pratique

```python
from sklearn.datasets import make_classification
from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = make_classification(random_state=0)
pipe = Pipeline(steps=[("sc", StandardScaler()), ("clf", SVC())])
grille = {"clf__C": [0.1, 1, 10]}  # nom de l'étape + __ + paramètre
print(GridSearchCV(pipe, grille).fit(X, y).best_params_)
```

## Pièges courants

- Ajuster le scaler avant la validation croisée : le mettre dans le Pipeline pour éviter la fuite.
- Écrire `C` seul dans la grille : préfixer par le nom de l'étape, `clf__C`.

## À retenir

- Couples (nom, objet), dans l'ordre.
- Le nom sert à régler les paramètres.
