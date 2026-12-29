---
mot: HDI
titre: "HDI (intervalle de plus haute densité)"
niveau: 3
voir_aussi: [PPV, SCORER]
docs:
  - titre: "ArviZ – hdi"
    url: https://python.arviz.org/projects/stats/en/latest/api/generated/arviz_stats.hdi.html
defis:
  - affirmation: "Le HDI regroupe les valeurs les plus denses d'une distribution jusqu'à la probabilité voulue."
    reponse: vrai
    explication: "Dedans, tout est plus plausible que dehors."
    phrase: "Le HDI est **la zone la plus dense d'une loi a posteriori contenant une probabilité donnée**."
  - affirmation: "Un HDI à 94 % se lit exactement comme un intervalle de confiance."
    reponse: faux
    explication: "Les deux n'ont pas le même sens."
    phrase: "Le lire comme un intervalle de confiance : c'est une probabilité bayésienne, sous le modèle choisi."
---

## Définition

Le HDI est **la zone la plus dense d'une loi a posteriori contenant une probabilité donnée**. Pour une loi à une seule bosse, c'est l'intervalle le plus court.

## Analogie

Choisir les quartiers les plus peuplés jusqu'à couvrir 94 % des habitants.

## En pratique

```python
import numpy as np

x = np.sort(np.random.default_rng(0).exponential(size=10_000))
n = int(0.94 * len(x))
largeurs = x[n:] - x[:len(x) - n]
i = largeurs.argmin()          # fenêtre la plus courte
print(x[i], x[i + n])          # commence près de 0
```

## Pièges courants

- Le lire comme un intervalle de confiance : c'est une probabilité bayésienne, sous le modèle choisi.
- Résumer une loi à deux bosses par un seul intervalle : regarder la distribution.

## À retenir

- Le plus dense.
- Utile quand la loi est asymétrique.
