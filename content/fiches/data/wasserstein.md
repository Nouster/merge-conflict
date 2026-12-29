---
mot: WASSERSTEIN
titre: Wasserstein (distance du terrassier)
niveau: 3
voir_aussi: [DRIFT, DISTANCE, DISTRIBUTION]
docs:
  - titre: SciPy – wasserstein_distance
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.wasserstein_distance.html
defis:
  - affirmation: "La distance de Wasserstein tient compte de l'éloignement des valeurs."
    reponse: vrai
    explication: "Déplacer plus loin coûte plus."
    phrase: "Plus la masse voyage loin, plus la distance grandit."
  - affirmation: "Un seuil de Wasserstein se réutilise tel quel entre variables d'unités différentes."
    reponse: faux
    explication: "Elle dépend de l'unité."
    phrase: "Comparer des variables d'unités différentes : la distance suit l'échelle, normaliser d'abord."
---

## Définition

La distance de Wasserstein mesure **le travail minimal pour transformer une distribution en une autre**. Elle reste informative même sans recouvrement, ce qui aide à suivre la dérive des données.

## Analogie

Des tas de sable à remodeler : on compte la quantité et le trajet.

## En pratique

```python
from scipy.stats import wasserstein_distance

train = [1, 2, 3, 4]
prod = [3, 4, 5, 6]                      # tout décalé de 2
print(wasserstein_distance(train, prod))  # 2.0
```

## Pièges courants

- Comparer des variables d'unités différentes : la distance suit l'échelle, normaliser d'abord.
- Alerter sur une valeur sans repère : le bruit d'échantillonnage en donne aussi, calibrer le seuil sur l'historique.

## À retenir

- Plus la masse voyage loin, plus la distance grandit.
- Elle s'exprime dans l'unité de la variable.
