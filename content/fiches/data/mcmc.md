---
mot: MCMC
titre: "Markov Chain Monte Carlo (MCMC)"
niveau: 2
voir_aussi: [HIST, TRADEOFF]
docs:
  - titre: "Stan – MCMC sampling"
    url: https://mc-stan.org/docs/reference-manual/mcmc.html
defis:
  - affirmation: "MCMC se passe de la constante de normalisation."
    reponse: vrai
    explication: "Seuls des rapports de densités comptent."
    phrase: "La constante de normalisation n'a pas besoin d'être calculée"
  - affirmation: "Les tirages successifs d'une chaîne sont indépendants."
    reponse: faux
    explication: "Chacun dépend du précédent."
    phrase: "Traiter les tirages comme indépendants : ils sont corrélés, regarder la taille d'échantillon effective."
---

## Définition

MCMC **tire des échantillons d'une loi difficile en construisant une chaîne de Markov qui la visite en proportion de sa probabilité**. La constante de normalisation n'a pas besoin d'être calculée, contrairement à un calcul exact de la loi.

## Analogie

Un promeneur qui erre dans un relief et s'attarde sur les hauteurs : ses positions dessinent la carte.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
densite = lambda t: np.exp(-t**2 / 2)  # à une constante près
x, chaine = 0.0, []
for _ in range(5000):
    y = x + rng.normal()
    if rng.random() < densite(y) / densite(x):  # Metropolis
        x = y
    chaine.append(x)
print(np.mean(chaine[500:]), np.std(chaine[500:]))
```

## Pièges courants

- Garder le tout début de la chaîne : écarter la période de chauffe.
- Traiter les tirages comme indépendants : ils sont corrélés, regarder la taille d'échantillon effective.
- Se fier à une seule chaîne : en lancer plusieurs et comparer.

## À retenir

- Échantillonner au lieu d'intégrer.
- La convergence se vérifie, elle ne se suppose pas.
