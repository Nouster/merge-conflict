---
mot: EFFECT
titre: "Effect size (taille d'effet)"
niveau: 2
voir_aussi: [PVALUE, ANCOVA]
docs:
  - titre: "Wikipedia – Effect size"
    url: https://en.wikipedia.org/wiki/Effect_size
defis:
  - affirmation: "Un résultat significatif peut avoir une ampleur négligeable."
    reponse: vrai
    explication: "Un grand échantillon détecte de très petits écarts."
    phrase: "Avec beaucoup de données, un écart négligeable peut être significatif."
  - affirmation: "Les seuils de Cohen s'appliquent à tous les domaines."
    reponse: faux
    explication: "L'importance dépend du contexte."
    phrase: "Appliquer les seuils de Cohen partout : juger selon le domaine."
---

## Définition

Un **effect** se quantifie par sa **taille** : la force d'une différence ou d'une relation, par exemple le d de Cohen. Elle répond à « **de combien ?** », pas seulement à « est-ce détectable ? ».

## Analogie

Un régime fait perdre du poids : reste à savoir si c'est 50 grammes ou 5 kilos.

## En pratique

```python
import numpy as np

a = np.array([10.0, 12, 11, 13])
b = np.array([12.0, 14, 13, 15])
s = np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2)  # groupes de même taille
d = (b.mean() - a.mean()) / s                     # d de Cohen
```

## Pièges courants

- Confondre significatif et important : annoncer aussi l'ampleur de l'écart.
- Appliquer les seuils de Cohen partout : juger selon le domaine.

## À retenir

- Détecter n'est pas mesurer.
- Publier taille et incertitude.
- Avec beaucoup de données, un écart négligeable peut être significatif.
