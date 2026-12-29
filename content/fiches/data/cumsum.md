---
mot: CUMSUM
titre: "Somme cumulée"
niveau: 3
voir_aussi: [ROLLING, EXPANDING, EWM]
docs:
  - titre: "NumPy – cumsum"
    url: https://numpy.org/doc/stable/reference/generated/numpy.cumsum.html
defis:
  - affirmation: "Sur un tableau 2D, np.cumsum sans axis aplatit d'abord les données."
    reponse: vrai
    explication: "Le résultat est alors à une dimension."
    phrase: "Sans axis, NumPy aplatit le tableau avant de cumuler."
  - affirmation: "Une somme cumulée par client se calcule juste sans trier par date."
    reponse: faux
    explication: "L'ordre des lignes détermine chaque valeur intermédiaire."
    phrase: "Cumuler sans trier : triez par date avant, sinon les soldes intermédiaires sont faux."
---

## Définition

La **somme cumulée** donne à chaque position **le total de tout ce qui précède, élément courant compris**. Sans axis, NumPy aplatit le tableau avant de cumuler.

## Analogie

Le compteur kilométrique : chaque relevé inclut tous les trajets passés.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"id": [1, 1, 2], "montant": [10, 5, 7]})
df["solde"] = df.groupby("id")["montant"].cumsum()  # cumul par client
print(df)
```

## Pièges courants

- Cumuler sans trier : triez par date avant, sinon les soldes intermédiaires sont faux.
- Cumuler tous les clients ensemble : groupez d'abord par identifiant.

## À retenir

- Total courant à chaque ligne.
- L'ordre compte.
