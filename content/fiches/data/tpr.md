---
mot: TPR
titre: "TPR (taux de vrais positifs)"
niveau: 1
voir_aussi: [RECALL, FNR, FPR]
docs:
  - titre: "scikit-learn – recall_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.recall_score.html
defis:
  - affirmation: "Le TPR porte un autre nom : le rappel."
    reponse: vrai
    explication: "Les deux mesurent la même chose."
    phrase: "TPR = TP / (TP + FN)."
  - affirmation: "Un TPR de 100 % prouve que le modèle est bon."
    reponse: faux
    explication: "Dire toujours oui suffit à l'obtenir."
    phrase: "Le lire seul : tout déclarer positif donne 100 %, il faut aussi regarder les fausses alarmes."
---

## Définition

Le **TPR est la part des positifs réels que le modèle retrouve**. Appelé aussi rappel ou sensibilité, il compte ce qu'on ne laisse pas passer.

## Analogie

Un filet de pêche : quelle part des poissons visés finit dedans, quoi qu'il ramasse d'autre.

## En pratique

```python
from sklearn.metrics import recall_score

reel = [1, 1, 1, 1, 0]
prevu = [1, 1, 1, 0, 1]
print(recall_score(reel, prevu))  # 3 retrouvés sur 4
```

## Pièges courants

- Le lire seul : tout déclarer positif donne 100 %, il faut aussi regarder les fausses alarmes.
- Le confondre avec la précision : il divise par les positifs réels, pas par les alertes émises.

## À retenir

- TPR = TP / (TP + FN).
- Il forme avec le FPR la courbe ROC.
