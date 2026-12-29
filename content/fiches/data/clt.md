---
mot: CLT
titre: "CLT (théorème central limite)"
niveau: 2
voir_aussi: [DISTRIBUTION, STUDENT]
docs:
  - titre: "Wikipedia – Central limit theorem"
    url: https://en.wikipedia.org/wiki/Central_limit_theorem
defis:
  - affirmation: "Les données de départ n'ont pas besoin d'être normales."
    reponse: vrai
    explication: "La convergence concerne la moyenne."
    phrase: "Les données elles-mêmes n'ont pas besoin d'être normales."
  - affirmation: "Un grand échantillon rend les données elles-mêmes normales."
    reponse: faux
    explication: "Leur loi ne change pas."
    phrase: "Croire que les données deviennent normales avec l'effectif : c'est la loi de la moyenne qui s'en rapproche."
---

## Définition

Le **CLT** dit que la moyenne de nombreuses variables **indépendantes, de même loi et de variance finie**, suit approximativement une **loi normale**. Les données elles-mêmes n'ont pas besoin d'être normales.

## Analogie

Un lancer de dé est plat ; la moyenne de cinquante lancers se concentre en cloche autour de 3,5.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
x = rng.exponential(size=(10_000, 50))  # très asymétrique
moyennes = x.mean(axis=1)               # presque en cloche
moyennes.std()                          # proche de 1 / sqrt(50)
```

## Pièges courants

- Croire que les données deviennent normales avec l'effectif : c'est la loi de la moyenne qui s'en rapproche.
- L'invoquer pour des lois à variance infinie : vérifier les queues.

## À retenir

- Il concerne les moyennes.
- Leur dispersion est divisée par racine de n.
