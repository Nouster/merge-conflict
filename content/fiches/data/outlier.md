---
mot: OUTLIER
titre: "Valeur aberrante"
niveau: 1
voir_aussi: [IFOREST, MAE]
docs:
  - titre: "scikit-learn – Novelty and Outlier Detection"
    url: https://scikit-learn.org/stable/modules/outlier_detection.html
defis:
  - affirmation: "La médiane résiste mieux que la moyenne aux valeurs extrêmes."
    reponse: vrai
    explication: "Elle ne dépend que du rang des valeurs."
    phrase: "La moyenne et les carrés y sont sensibles, la médiane beaucoup moins."
  - affirmation: "Un point très éloigné des autres doit toujours être supprimé."
    reponse: faux
    explication: "C'est peut-être une information réelle."
    phrase: "Supprimer d'office les points extrêmes : vérifier d'abord s'il s'agit d'une erreur ou d'un cas réel."
---

## Définition

Un outlier est **une observation très éloignée du reste des données**. Il peut s'agir d'une erreur ou d'un cas rare bien réel, et il pèse lourd sur certaines méthodes.

## Analogie

Un millionnaire entre dans un café : le revenu moyen des clients explose, sans que personne soit plus riche.

## En pratique

```python
import numpy as np

revenus = np.array([20, 22, 25, 23, 900])
print(revenus.mean())      # tiré vers le haut par 900
print(np.median(revenus))  # bouge à peine
```

## Pièges courants

- Supprimer d'office les points extrêmes : vérifier d'abord s'il s'agit d'une erreur ou d'un cas réel.
- Résumer par la moyenne seule : la médiane résiste mieux aux valeurs extrêmes.

## À retenir

- Enquêter avant de supprimer.
- La moyenne et les carrés y sont sensibles, la médiane beaucoup moins.
