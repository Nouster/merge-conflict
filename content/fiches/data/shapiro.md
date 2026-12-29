---
mot: SHAPIRO
titre: Test de Shapiro-Wilk
niveau: 2
voir_aussi: [NORMAL, PVALUE, KURTOSIS]
docs:
  - titre: SciPy – scipy.stats.shapiro
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.shapiro.html
defis:
  - affirmation: "Une grande p-value ne démontre pas que les données sont normales."
    reponse: vrai
    explication: "L'absence de rejet n'est pas une preuve."
    phrase: "Conclure à la normalité parce que p dépasse 0,05 : on n'a seulement pas pu la rejeter."
  - affirmation: "Une petite p-value confirme la normalité."
    reponse: faux
    explication: "Elle la fait rejeter."
    phrase: "Une petite p-value fait rejeter cette hypothèse ; une grande ne la prouve pas."
---

## Définition

Le test de Shapiro-Wilk évalue **si un échantillon est compatible avec une loi normale**. Une petite p-value fait rejeter cette hypothèse ; une grande ne la prouve pas.

## Analogie

Poser un gabarit en cloche sur les données et chercher si ça dépasse trop.

## En pratique

```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(0)
x = rng.exponential(size=100)  # clairement non normal
res = stats.shapiro(x)
print(res.pvalue < 0.05)       # True : normalité rejetée
```

## Pièges courants

- Conclure à la normalité parce que p dépasse 0,05 : on n'a seulement pas pu la rejeter.
- Se fier au test sans regarder les données : ajouter un QQ-plot pour juger l'ampleur de l'écart.

## À retenir

- H0 : l'échantillon est normal.
- Regarder aussi le graphique.
