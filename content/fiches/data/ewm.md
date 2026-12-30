---
mot: EWM
titre: "Moyenne mobile exponentielle"
niveau: 3
voir_aussi: [ROLLING, EXPANDING, CUMSUM]
docs:
  - titre: "pandas – DataFrame.ewm"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.ewm.html
defis:
  - affirmation: "Avec ewm, les valeurs récentes pèsent plus que les anciennes."
    reponse: vrai
    explication: "Le poids décroît géométriquement avec l'âge."
    phrase: "Le poids de chaque observation décroît exponentiellement avec son âge."
  - affirmation: "Un alpha proche de 0 rend la courbe très réactive."
    reponse: faux
    explication: "C'est l'inverse : elle devient très lisse et lente."
    phrase: "Croire qu'un petit alpha réagit vite : il lisse fortement, augmentez-le pour suivre les changements."
---

## Définition

La méthode **ewm** calcule **des statistiques à pondération exponentielle**. Le poids de chaque observation décroît exponentiellement avec son âge.

## Analogie

La mémoire d'une dégustation : la dernière gorgée compte plus que la première.

## En pratique

```python
import pandas as pd

s = pd.Series([10, 10, 10, 20, 20])
lent = s.ewm(alpha=0.1, adjust=False).mean()
vif = s.ewm(alpha=0.8, adjust=False).mean()  # suit vite le saut
print(lent.tolist(), vif.tolist())
```

## Pièges courants

- Croire qu'un petit alpha réagit vite : il lisse fortement, augmentez-le pour suivre les changements.
- Lisser avant de découper train et test dans le désordre : triez par date et n'utilisez que le passé.

## À retenir

- Le récent pèse plus.
- alpha règle la réactivité.
