---
mot: PALETTE
titre: Palette de couleurs
niveau: 2
voir_aussi: [CMAP, SEABORN, LEGEND]
docs:
  - titre: seaborn – Choosing color palettes
    url: https://seaborn.pydata.org/tutorial/color_palettes.html
defis:
  - affirmation: "Un dégradé peut faire croire à un ordre entre catégories."
    reponse: vrai
    explication: "D'où les teintes distinctes pour des catégories."
    phrase: "Utiliser un dégradé pour des catégories sans ordre : il suggère un classement, préférer des teintes distinctes."
  - affirmation: "Plus un graphique a de couleurs, plus il est lisible."
    reponse: faux
    explication: "Trop de teintes deviennent indiscernables."
    phrase: "Multiplier les couleurs : au-delà d'une dizaine, on ne les distingue plus, mieux vaut regrouper."
---

## Définition

Une palette est **la liste de couleurs dans laquelle un graphique pioche**. Pour des catégories, on veut des teintes bien distinctes ; pour des valeurs, un dégradé qui progresse.

## Analogie

La boîte de feutres posée avant de dessiner : on choisit ceux qu'on ne confondra pas.

## En pratique

```python
import seaborn as sns
import matplotlib.pyplot as plt

couleurs = sns.color_palette("colorblind", 3)  # 3 teintes distinctes
sns.barplot(x=["a", "b", "c"], y=[3, 5, 2],
            hue=["a", "b", "c"], palette=couleurs, legend=False)
plt.show()
```

## Pièges courants

- Utiliser un dégradé pour des catégories sans ordre : il suggère un classement, préférer des teintes distinctes.
- Multiplier les couleurs : au-delà d'une dizaine, on ne les distingue plus, mieux vaut regrouper.

## À retenir

- Catégories : teintes distinctes.
- Penser aux daltoniens.
