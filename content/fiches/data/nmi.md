---
mot: NMI
titre: "NMI (information mutuelle normalisée)"
niveau: 2
voir_aussi: [AMI, ARI, CLUSTER]
docs:
  - titre: "scikit-learn – Mutual Information based scores"
    url: https://scikit-learn.org/stable/modules/clustering.html#mutual-info-score
defis:
  - affirmation: "Échanger les noms des groupes ne change pas la NMI."
    reponse: vrai
    explication: "Seul le regroupement compte."
    phrase: "Elle ignore le nom des groupes."
  - affirmation: "La NMI est corrigée de l'accord dû au hasard."
    reponse: faux
    explication: "C'est l'AMI qui l'est."
    phrase: "Contrairement à l'AMI, elle n'est pas corrigée de l'accord dû au hasard."
---

## Définition

La NMI **mesure ce qu'un découpage en groupes apprend sur un autre**, ramené entre 0 et 1. Elle ignore le nom des groupes. Contrairement à l'AMI, elle n'est pas corrigée de l'accord dû au hasard.

## Analogie

Deux bibliothécaires rangent les mêmes livres : connaître l'étagère chez l'un aide-t-il à deviner celle chez l'autre ?

## En pratique

```python
from sklearn.metrics import normalized_mutual_info_score

vrai = [0, 0, 1, 1]
trouve = [1, 1, 0, 0]   # mêmes groupes, noms échangés
print(normalized_mutual_info_score(vrai, trouve))  # 1.0
```

## Pièges courants

- Comparer des découpages aux nombres de groupes très différents : préférer l'AMI, corrigée du hasard.
- Comparer les numéros de groupe un à un comme une accuracy : seuls les regroupements comptent.

## À retenir

- De 0 à 1, noms des groupes sans importance.
- Pas de correction du hasard.
