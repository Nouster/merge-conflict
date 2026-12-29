---
mot: SPEARMAN
titre: "Corrélation de Spearman"
niveau: 3
voir_aussi: [KENDALL, MRR, COSINE]
docs:
  - titre: "SciPy – spearmanr"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.spearmanr.html
defis:
  - affirmation: "Spearman peut valoir 1 sur une relation non linéaire."
    reponse: vrai
    explication: "Une courbe toujours croissante conserve les rangs."
    phrase: "Détecte les relations monotones."
  - affirmation: "Un Spearman nul prouve l'indépendance des variables."
    reponse: faux
    explication: "Une relation non monotone peut donner zéro."
    phrase: "Lire un coefficient proche de 0 comme une absence de lien : une relation en U échappe aux rangs."
---

## Définition

La corrélation de **Spearman** est **la corrélation calculée sur les rangs**. Elle mesure à quel point deux variables évoluent dans le même sens, même si la relation n'est pas une droite.

## Analogie

Comparer le classement de deux jurys sans regarder les notes elles-mêmes.

## En pratique

```python
import numpy as np
from scipy import stats

x = np.arange(1, 11)
y = np.exp(x)                        # monotone, pas linéaire

print(round(stats.pearsonr(x, y)[0], 2))   # nettement sous 1
print(round(stats.spearmanr(x, y)[0], 2))  # 1.0 : rangs identiques
```

## Pièges courants

- Lire un coefficient proche de 0 comme une absence de lien : une relation en U échappe aux rangs.
- Confondre avec Pearson : ce dernier mesure une liaison linéaire sur les valeurs.

## À retenir

- Travaille sur les rangs.
- Détecte les relations monotones.
- Moins sensible aux valeurs extrêmes.
