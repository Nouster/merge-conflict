---
mot: COVERAGE
titre: "Couverture d'un intervalle"
niveau: 1
voir_aussi: [PREDICTION, PINBALL]
docs:
  - titre: "Wikipedia – Coverage probability"
    url: https://en.wikipedia.org/wiki/Coverage_probability
defis:
  - affirmation: "Une couverture élevée suffit à prouver que les intervalles sont utiles."
    reponse: faux
    explication: "La largeur compte aussi."
    phrase: "Viser la couverture seule : surveiller aussi la largeur des intervalles."
  - affirmation: "Un intervalle très large peut avoir une excellente couverture tout en étant inutile."
    reponse: vrai
    explication: "Il contient tout mais n'informe pas."
    phrase: "Un intervalle utile est fiable et étroit."
---

## Définition

La **coverage** est la **part des vraies valeurs qui tombent dans les intervalles annoncés**. Elle vérifie qu'un modèle qui promet 90 % tient à peu près parole.

## Analogie

Une météo qui annonce une fourchette de températures : combien de jours tombe-t-elle dedans ?

## En pratique

```python
import numpy as np

reel = np.array([5, 7, 12])
bas, haut = np.array([4, 6, 8]), np.array([6, 9, 10])
dedans = (reel >= bas) & (reel <= haut)
print(dedans.mean())  # 2 sur 3
```

## Pièges courants

- Viser la couverture seule : surveiller aussi la largeur des intervalles.
- La mesurer sur les données d'entraînement : la vérifier sur des données nouvelles.

## À retenir

- Promis contre observé.
- Un intervalle utile est fiable et étroit.
