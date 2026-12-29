---
mot: TRAINSET
titre: "Jeu d'entraînement"
niveau: 1
voir_aussi: [TESTSET, OVERFIT, UNSEEN]
docs:
  - titre: "scikit-learn – train_test_split"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html
defis:
  - affirmation: "Le modèle ajuste ses paramètres sur le train set."
    reponse: vrai
    explication: "C'est le rôle de cette part des données."
    phrase: "Le modèle apprend sur cette part seulement."
  - affirmation: "Un bon score sur le train set prouve que le modèle généralise."
    reponse: faux
    explication: "Il peut avoir tout mémorisé."
    phrase: "Évaluer le modèle sur ses données d'apprentissage : le score flatte, il faut des données jamais vues."
---

## Définition

Le **train set est la part des données sur laquelle le modèle ajuste ses paramètres**. On en garde d'autres à l'écart pour vérifier qu'il a appris et non mémorisé.

## Analogie

Les exercices corrigés avant un examen : les réussir par cœur ne dit rien de la copie du jour J.

## En pratique

```python
from sklearn.model_selection import train_test_split

X = [[i] for i in range(10)]
y = [0, 1] * 5
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3)
print(len(X_train), len(X_test))  # 7 pour apprendre, 3 pour juger
```

## Pièges courants

- Évaluer le modèle sur ses données d'apprentissage : le score flatte, il faut des données jamais vues.
- Ajuster la mise à l'échelle sur toutes les données avant de couper : l'information fuit, il faut l'ajuster sur l'apprentissage seul.

## À retenir

- Le modèle apprend sur cette part seulement.
- Le jugement se fait ailleurs.
