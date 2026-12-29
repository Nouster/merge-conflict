---
mot: MAR
titre: "Manquant au hasard (MAR)"
niveau: 2
voir_aussi: [EDA, ATTRIBUTE]
docs:
  - titre: "Flexible Imputation of Missing Data – MCAR, MAR, MNAR"
    url: https://stefvanbuuren.name/fimd/sec-MCAR.html
defis:
  - affirmation: "Sous MAR, d'autres colonnes observées expliquent les trous."
    reponse: vrai
    explication: "C'est la définition."
    phrase: "**l'absence dépend d'autres données observées, mais plus de la valeur manquante une fois celles-ci connues**"
  - affirmation: "MAR signifie que les valeurs manquent totalement au hasard."
    reponse: faux
    explication: "C'est MCAR."
    phrase: "Lire « at random » comme « totalement au hasard » : ce cas-là est MCAR."
---

## Définition

MAR (missing at random) désigne des valeurs dont **l'absence dépend d'autres données observées, mais plus de la valeur manquante une fois celles-ci connues**. MCAR ne dépend de rien ; MNAR dépend encore de ce qui manque.

## Analogie

Les jeunes répondent moins à une question sur la santé : connaissant l'âge, les silences n'apprennent plus rien sur la réponse.

## En pratique

```python
import numpy as np
import pandas as pd

rng = np.random.default_rng(0)
df = pd.DataFrame({"age": rng.integers(18, 80, 1000), "revenu": rng.normal(2000, 300, 1000)})
p = np.where(df["age"] < 30, 0.4, 0.05)  # dépend de l'âge, observé
df.loc[rng.random(1000) < p, "revenu"] = np.nan
print(df["revenu"].isna().groupby(df["age"] < 30).mean())
```

## Pièges courants

- Lire « at random » comme « totalement au hasard » : ce cas-là est MCAR.
- Croire qu'un test sur les données prouve MAR contre MNAR : il faut des hypothèses sur la collecte.

## À retenir

- L'absence s'explique par l'observé.
- Imputer en s'aidant des colonnes liées.
