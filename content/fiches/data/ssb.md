---
mot: SSB
titre: "SSB (dispersion entre groupes)"
niveau: 1
voir_aussi: [SSW, TSS]
docs:
  - titre: "Wikipedia – One-way analysis of variance"
    url: https://en.wikipedia.org/wiki/One-way_analysis_of_variance
defis:
  - affirmation: "Une SSB se calcule sans tenir compte de la taille des groupes."
    reponse: faux
    explication: "Chaque groupe est pondéré par son effectif."
    phrase: "Oublier la taille des groupes : chaque écart se multiplie par l'effectif."
  - affirmation: "La dispersion totale se décompose entre les groupes et à l'intérieur des groupes."
    reponse: vrai
    explication: "TSS = SSB + SSW."
    phrase: "Dispersion totale = entre + à l'intérieur."
---

## Définition

La **SSB** mesure **à quel point les centres des groupes s'écartent du centre global**, en tenant compte de leur taille. Grande, elle signale des groupes bien distincts.

## Analogie

La distance entre les villages et le centre de la région, comptée pour chaque habitant.

## En pratique

```python
import numpy as np

groupes = [np.array([1, 3]), np.array([7, 9])]
tout = np.concatenate(groupes).mean()
ssb = sum(len(g) * (g.mean() - tout) ** 2 for g in groupes)
print(ssb)  # 36.0
```

## Pièges courants

- La juger seule : la comparer à la dispersion interne des groupes.
- Oublier la taille des groupes : chaque écart se multiplie par l'effectif.

## À retenir

- Écart des centres de groupe au centre global.
- Dispersion totale = entre + à l'intérieur.
