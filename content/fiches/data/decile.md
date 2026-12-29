---
mot: DECILE
titre: "Décile"
niveau: 3
voir_aussi: [QUARTILE, BINS, UPLIFT]
docs:
  - titre: "pandas – qcut"
    url: https://pandas.pydata.org/docs/reference/api/pandas.qcut.html
defis:
  - affirmation: "Chaque décile contient environ un dixième des observations."
    reponse: vrai
    explication: "C'est la définition du découpage."
    phrase: "Dix tranches de 10 % chacune."
  - affirmation: "`pd.cut(p, 10)` produit des tranches de même effectif."
    reponse: faux
    explication: "Elle produit des tranches de même largeur."
    phrase: "Utiliser `cut` pour des effectifs égaux : `cut` fait des largeurs égales, `qcut` des effectifs égaux."
---

## Définition

Les **déciles** sont **les seuils qui découpent des valeurs triées en dix parts d'effectifs égaux**. En scoring, on compare le comportement réel de chaque tranche pour juger le classement.

## Analogie

Ranger une promotion par note et former dix groupes de même taille.

## En pratique

```python
import numpy as np
import pandas as pd

p = pd.Series(np.random.default_rng(0).random(1000))
d = pd.qcut(p, 10, labels=False)     # 0 (bas) à 9 (haut)

print(d.value_counts().unique())     # [100]
print(d.nunique())                   # 10
```

## Pièges courants

- Utiliser `cut` pour des effectifs égaux : `cut` fait des largeurs égales, `qcut` des effectifs égaux.
- Recalculer les seuils à chaque lot en production : figer ceux de la référence avec `retbins=True`.

## À retenir

- Dix tranches de 10 % chacune.
- Le haut du score doit concentrer les positifs.
- Des ex æquo peuvent perturber le découpage.
