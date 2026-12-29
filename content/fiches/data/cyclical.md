---
mot: CYCLICAL
titre: "Encodage cyclique (cyclical)"
niveau: 2
voir_aussi: [EXTRACTION, COSINE]
docs:
  - titre: "scikit-learn – Time-related feature engineering"
    url: https://scikit-learn.org/stable/auto_examples/applications/plot_cyclical_feature_engineering.html
defis:
  - affirmation: "Il faut deux colonnes, sinus et cosinus."
    reponse: vrai
    explication: "Une seule serait ambiguë."
    phrase: "Deux colonnes : sin et cos."
  - affirmation: "Pour des heures, on divise par 23."
    reponse: faux
    explication: "La période est de 24 heures."
    phrase: "Diviser par 23 au lieu de 24 : utiliser la période complète, sinon 23 h et 0 h se confondent."
---

## Définition

Une variable **cyclical** **revient à son point de départ** : heure, jour, mois. L'encoder par **sinus et cosinus** place la fin du cycle près du début, ce qu'un simple entier ne fait pas.

## Analogie

Le cadran d'une horloge : 11 h et 1 h sont proches, alors que 11 et 1 sont loin sur une règle.

## En pratique

```python
import numpy as np

heure = np.array([0, 6, 12, 23])
angle = 2 * np.pi * heure / 24
x = np.c_[np.sin(angle), np.cos(angle)]  # 23 h est près de 0 h
```

## Pièges courants

- Diviser par 23 au lieu de 24 : utiliser la période complète, sinon 23 h et 0 h se confondent.
- Garder uniquement le sinus : ajouter le cosinus.

## À retenir

- Deux colonnes : sin et cos.
- La période doit être exacte.
