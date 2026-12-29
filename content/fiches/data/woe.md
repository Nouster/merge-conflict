---
mot: WOE
titre: "WOE (weight of evidence)"
niveau: 3
voir_aussi: [ENCODING, LOGIT, LEAK]
docs:
  - titre: "Category Encoders – Weight of Evidence"
    url: https://contrib.scikit-learn.org/category_encoders/woe.html
defis:
  - affirmation: "Le WOE se calcule à partir de la cible."
    reponse: vrai
    explication: "Il compare les parts de bons et de mauvais."
    phrase: "Encodage qui utilise la cible."
  - affirmation: "On peut calculer le WOE sur le jeu de test sans risque."
    reponse: faux
    explication: "La cible fuiterait."
    phrase: "Calculer l'encodage sur tout le jeu : l'apprendre sur le train seul, idéalement par plis."
---

## Définition

Le **WOE** remplace une catégorie par **le logarithme du rapport entre sa part des bons et sa part des mauvais**. La variable devient numérique et s'accorde bien avec une régression logistique.

## Analogie

Une balance : chaque catégorie fait pencher d'un côté, plus ou moins fort.

## En pratique

```python
import numpy as np

bons = {"A": 80, "B": 20}
mauvais = {"A": 20, "B": 80}

for cat in bons:
    pct_b = bons[cat] / sum(bons.values())
    pct_m = mauvais[cat] / sum(mauvais.values())
    print(cat, round(float(np.log(pct_b / pct_m)), 2))  # ±1.39
```

## Pièges courants

- Calculer l'encodage sur tout le jeu : l'apprendre sur le train seul, idéalement par plis.
- Ignorer les catégories rares ou sans un des deux groupes : lisser ou regrouper.

## À retenir

- Encodage qui utilise la cible.
- Signe : côté des bons ou des mauvais (selon la convention).
- Zéro : catégorie neutre.
