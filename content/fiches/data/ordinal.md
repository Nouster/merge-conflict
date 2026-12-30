---
mot: ORDINAL
titre: Variable ordinale
niveau: 2
voir_aussi: [ONEHOT, ENCODING, CATEGORY]
docs:
  - titre: scikit-learn – OrdinalEncoder
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OrdinalEncoder.html
defis:
  - affirmation: "Sans consigne, l'encodeur classe les modalités par l'alphabet."
    reponse: vrai
    explication: "L'ordre métier doit être fourni."
    phrase: "Laisser l'encodeur trier seul : il suit l'alphabet, fournir `categories` explicitement."
  - affirmation: "Une variable ordinale garantit des écarts égaux entre modalités."
    reponse: faux
    explication: "Les distances sont inconnues."
    phrase: "Une variable ordinale a **des modalités classées, mais sans distance connue entre elles**."
---

## Définition

Une variable ordinale a **des modalités classées, mais sans distance connue entre elles**. On peut les coder par des rangs, ce qui serait arbitraire pour des catégories sans hiérarchie.

## Analogie

Le podium : on sait qui devance qui, pas de combien de secondes.

## En pratique

```python
from sklearn.preprocessing import OrdinalEncoder

X = [["petit"], ["grand"], ["moyen"]]
enc = OrdinalEncoder(categories=[["petit", "moyen", "grand"]])  # ordre imposé
print(enc.fit_transform(X))  # 0, 2, 1
```

## Pièges courants

- Laisser l'encodeur trier seul : il suit l'alphabet, fournir `categories` explicitement.
- Coder des villes en 1, 2, 3 : le modèle y lit un classement, préférer le one-hot.

## À retenir

- Classement oui, écarts non.
- Imposer l'ordre à la main.
