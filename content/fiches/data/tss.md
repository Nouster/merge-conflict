---
mot: TSS
titre: "Somme totale des carrés (TSS)"
niveau: 1
voir_aussi: [VARIANCE, BASELINE, METRIC]
docs:
  - titre: "Wikipedia – Total sum of squares"
    url: https://en.wikipedia.org/wiki/Total_sum_of_squares
defis:
  - affirmation: "La TSS mesure les erreurs du modèle."
    reponse: faux
    explication: "C'est la RSS."
    phrase: "Confondre TSS et RSS : la première mesure l'écart à la moyenne, la seconde l'erreur du modèle."
  - affirmation: "La TSS ne dépend pas du modèle choisi."
    reponse: vrai
    explication: "Seules les valeurs observées comptent."
    phrase: "Écarts à la moyenne, au carré."
---

## Définition

La **TSS** additionne **les carrés des écarts entre chaque valeur et leur moyenne**. Elle représente la dispersion totale qu'un modèle essaie d'expliquer.

## Analogie

Mesurer le désordre d'une pièce avant de ranger, pour juger ensuite du travail fait.

## En pratique

```python
import numpy as np

y = np.array([2, 4, 6])
tss = ((y - y.mean()) ** 2).sum()    # écarts à la moyenne
rss = ((y - [2, 4, 5]) ** 2).sum()   # erreurs du modèle
print(1 - rss / tss)                 # R² = 0.875
```

## Pièges courants

- Confondre TSS et RSS : la première mesure l'écart à la moyenne, la seconde l'erreur du modèle.
- Croire que R² reste toujours positif : un modèle pire que la moyenne donne un R² négatif.

## À retenir

- Écarts à la moyenne, au carré.
- Sert de référence à R².
