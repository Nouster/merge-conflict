---
mot: BAG
titre: "Bag (échantillon bootstrap)"
niveau: 1
voir_aussi: [ENSEMBLE, FOREST, VOTE]
docs:
  - titre: "scikit-learn – Bagging"
    url: https://scikit-learn.org/stable/modules/ensemble.html#bagging
defis:
  - affirmation: "Un même exemple peut apparaître plusieurs fois dans un bag."
    reponse: vrai
    explication: "Le tirage se fait avec remise."
    phrase: "Tirage avec remise, un par modèle."
  - affirmation: "Un tirage bootstrap contient chaque exemple au moins une fois."
    reponse: faux
    explication: "Environ un tiers est absent."
    phrase: "Croire qu'un tirage contient tous les exemples : environ un tiers reste dehors et peut servir à évaluer."
---

## Définition

En bagging, un **bag est un échantillon tiré avec remise dans les données d'apprentissage**. Chaque modèle reçoit le sien, ce qui les rend différents les uns des autres.

## Analogie

Piocher des billes dans un sac en remettant chacune : certaines sortent deux fois, d'autres jamais.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
donnees = np.arange(10)
sac = rng.choice(donnees, size=10, replace=True)  # tirage avec remise
print(sorted(sac), set(donnees) - set(sac))
```

## Pièges courants

- Tirer sans remise à taille égale : on retrouve les données d'origine, il faut remettre chaque exemple.
- Croire qu'un tirage contient tous les exemples : environ un tiers reste dehors et peut servir à évaluer.

## À retenir

- Tirage avec remise, un par modèle.
- Les oubliés forment l'ensemble out-of-bag.
