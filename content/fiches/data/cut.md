---
mot: CUT
titre: "cut (découper en intervalles)"
niveau: 3
voir_aussi: [BINS, KBINS, QUARTILE]
docs:
  - titre: "pandas – cut"
    url: https://pandas.pydata.org/docs/reference/api/pandas.cut.html
defis:
  - affirmation: "pd.cut range des valeurs continues dans des intervalles choisis."
    reponse: vrai
    explication: "Les bornes sont explicites."
    phrase: "La fonction `pd.cut` **range des valeurs continues dans des intervalles dont vous fixez les bornes**."
  - affirmation: "pd.cut crée des groupes contenant chacun le même nombre de lignes."
    reponse: faux
    explication: "C'est le rôle de qcut."
    phrase: "Attendre des groupes de même effectif : `pd.cut` découpe selon les valeurs, utilisez `pd.qcut` pour découper selon les quantiles."
---

## Définition

La fonction `pd.cut` **range des valeurs continues dans des intervalles dont vous fixez les bornes**. Elle transforme un âge ou un montant en catégories lisibles et stables.

## Analogie

Trier des œufs avec des calibres fixés d'avance, quel que soit le nombre d'œufs dans chacun.

## En pratique

```python
import pandas as pd

ages = pd.Series([0, 12, 18, 40, 70])
tranches = pd.cut(ages, bins=[0, 18, 65, 99])
print(tranches)  # 0 donne NaN : borne gauche exclue

print(pd.cut(ages, bins=[0, 18, 65, 99], include_lowest=True))
```

## Pièges courants

- Attendre des groupes de même effectif : `pd.cut` découpe selon les valeurs, utilisez `pd.qcut` pour découper selon les quantiles.
- Oublier les valeurs hors bornes : elles deviennent manquantes sans erreur, contrôlez-les après le découpage.

## À retenir

- Bornes fixes avec `cut`, quantiles avec `qcut`.
- Intervalles fermés à droite par défaut.
