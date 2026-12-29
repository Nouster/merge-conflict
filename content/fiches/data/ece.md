---
mot: ECE
titre: "Expected Calibration Error (ECE)"
niveau: 2
voir_aussi: [BENCHMARK, HIST]
docs:
  - titre: "scikit-learn – Probability calibration"
    url: https://scikit-learn.org/stable/modules/calibration.html
defis:
  - affirmation: "La valeur de l'ECE dépend des tranches choisies."
    reponse: vrai
    explication: "Le découpage change les moyennes."
    phrase: "Dépend du découpage en tranches."
  - affirmation: "Un ECE nul garantit un modèle utile."
    reponse: faux
    explication: "Il peut ne rien discriminer."
    phrase: "Croire qu'un ECE nul prouve un bon modèle : annoncer toujours la fréquence de base peut suffire."
---

## Définition

L'ECE mesure **l'écart moyen entre la confiance annoncée et la réussite observée**, par tranches de confiance pondérées par leur effectif. L'accuracy compte les bonnes réponses ; l'ECE juge si les probabilités sont honnêtes.

## Analogie

Une météo qui annonce 70 % de pluie : sur ces jours-là, il devrait pleuvoir environ sept fois sur dix.

## En pratique

```python
import numpy as np

conf = np.array([0.95, 0.9, 0.85, 0.65, 0.6, 0.55])
juste = np.array([1, 1, 0, 1, 0, 0])
ece = 0.0
for bas, haut in [(0.5, 0.75), (0.75, 1.0)]:
    m = (conf > bas) & (conf <= haut)
    if m.any():
        ece += m.mean() * abs(juste[m].mean() - conf[m].mean())
print(round(ece, 3))
```

## Pièges courants

- Croire qu'un ECE nul prouve un bon modèle : annoncer toujours la fréquence de base peut suffire.
- Comparer des ECE calculés avec des tranches différentes : garder le même découpage.

## À retenir

- Confiance contre réussite observée.
- Dépend du découpage en tranches.
