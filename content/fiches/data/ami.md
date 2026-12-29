---
mot: AMI
titre: "AMI (information mutuelle ajustée)"
niveau: 1
voir_aussi: [SILHOUETTE, CLUSTER, KAPPA]
docs:
  - titre: "scikit-learn – adjusted_mutual_info_score"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.adjusted_mutual_info_score.html
defis:
  - affirmation: "Renuméroter les groupes ne change pas l'AMI."
    reponse: vrai
    explication: "Seule la composition compte."
    phrase: "Insensible à la numérotation."
  - affirmation: "L'AMI ne descend jamais sous zéro."
    reponse: faux
    explication: "Elle peut être légèrement négative."
    phrase: "Croire qu'elle est toujours positive : un accord pire que le hasard donne une valeur négative."
---

## Définition

L'**AMI mesure l'accord entre deux découpages en groupes en retirant la part due au hasard**. Elle vaut 1 pour un accord parfait et environ 0 pour un accord fortuit.

## Analogie

Deux élèves qui cochent au hasard tombent parfois d'accord : on retire ces coups de chance avant de crier à la copie.

## En pratique

```python
from sklearn.metrics import adjusted_mutual_info_score

a = [0, 0, 1, 1]
b = [1, 1, 0, 0]
print(adjusted_mutual_info_score(a, b))  # 1.0 : mêmes groupes, autres numéros
```

## Pièges courants

- Comparer les numéros de groupes un à un : ils sont arbitraires, l'AMI regarde la composition.
- Croire qu'elle est toujours positive : un accord pire que le hasard donne une valeur négative.

## À retenir

- Accord entre découpages, hasard retiré.
- Insensible à la numérotation.
