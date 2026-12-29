---
mot: TRADEOFF
titre: "Compromis (trade-off)"
niveau: 2
voir_aussi: [BENCHMARK, ABLATION]
docs:
  - titre: "scikit-learn – Bias-variance decomposition"
    url: https://scikit-learn.org/stable/auto_examples/ensemble/plot_bias_variance.html
defis:
  - affirmation: "Un modèle très souple risque de suivre le bruit."
    reponse: vrai
    explication: "Sa variance est élevée."
    phrase: "un modèle trop simple rate la tendance, un modèle trop souple suit le bruit"
  - affirmation: "La plus faible erreur d'entraînement désigne le meilleur modèle."
    reponse: faux
    explication: "Il faut valider à part."
    phrase: "Choisir la complexité sur l'erreur d'entraînement : la choisir par validation."
---

## Définition

Un trade-off est un compromis où **améliorer une qualité se paie sur une autre**. Le plus célèbre oppose biais et variance : un modèle trop simple rate la tendance, un modèle trop souple suit le bruit.

## Analogie

Une valise cabine : chaque pull de plus prend la place d'une paire de chaussures.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
x = np.linspace(0, 1, 20)
y = np.sin(6 * x) + rng.normal(0, 0.2, 20)
for degre in (1, 4, 12):
    coefs = np.polyfit(x, y, degre)
    ecart = np.mean((np.polyval(coefs, x) - y) ** 2)
    print(degre, ecart)  # baisse sur le train, pas forcément ailleurs
```

## Pièges courants

- Choisir la complexité sur l'erreur d'entraînement : la choisir par validation.
- Chercher à annuler biais et variance à la fois : viser le meilleur total sur des données neuves.

## À retenir

- Gagner d'un côté coûte souvent de l'autre.
- On arbitre selon le coût des erreurs.
