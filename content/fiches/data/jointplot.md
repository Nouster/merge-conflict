---
mot: JOINTPLOT
titre: Jointplot
niveau: 2
voir_aussi: [MARGINAL, REGPLOT, SCATTERPLOT]
docs:
  - titre: seaborn – jointplot
    url: https://seaborn.pydata.org/generated/seaborn.jointplot.html
defis:
  - affirmation: "Les distributions en marge ne disent rien du lien entre les deux variables."
    reponse: vrai
    explication: "Chaque marge ignore l'autre variable."
    phrase: "Déduire le lien des seules marges : elles ignorent la relation, regarder le centre."
  - affirmation: "`jointplot` se place dans un sous-graphique existant via `ax`."
    reponse: faux
    explication: "Il crée sa propre figure."
    phrase: "L'utiliser comme une case dans des sous-graphiques : il crée sa propre figure, prendre `scatterplot` avec `ax`."
---

## Définition

`jointplot` montre **la relation entre deux variables au centre et la distribution de chacune dans les marges**. Un simple nuage de points ne donne pas aussi nettement ces distributions séparées.

## Analogie

Un tableau à double entrée avec ses totaux en bout de ligne et de colonne.

## En pratique

```python
import numpy as np
import seaborn as sns
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
x = rng.normal(size=500)
y = x + rng.normal(size=500)
sns.jointplot(x=x, y=y, kind="hex")  # centre en hexagones, marges à part
plt.show()
```

## Pièges courants

- L'utiliser comme une case dans des sous-graphiques : il crée sa propre figure, prendre `scatterplot` avec `ax`.
- Déduire le lien des seules marges : elles ignorent la relation, regarder le centre.

## À retenir

- Centre : le couple ; marges : chacune seule.
- `kind` change la représentation.
