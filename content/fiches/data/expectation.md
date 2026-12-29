---
mot: EXPECTATION
titre: Espérance (expectation)
niveau: 2
voir_aussi: [VARIANCE, DISTRIBUTION, CLT]
docs:
  - titre: SciPy – rv_continuous.expect
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.rv_continuous.expect.html
defis:
  - affirmation: "Certaines lois n'ont pas d'espérance."
    reponse: vrai
    explication: "La loi de Cauchy en est l'exemple."
    phrase: "Croire qu'elle existe toujours : la loi de Cauchy n'en a pas, vérifier la loi utilisée."
  - affirmation: "L'espérance est forcément une valeur que l'on peut tirer."
    reponse: faux
    explication: "Un dé ne donne pas 3,5."
    phrase: "Attendre l'espérance à chaque tirage : un dé ne fait jamais 3,5, c'est une moyenne à long terme."
---

## Définition

L'espérance est **la moyenne des valeurs possibles, pondérées par leur probabilité**. Elle appartient à la loi, tandis que la moyenne observée dépend de l'échantillon.

## Analogie

Le point d'équilibre d'une règle chargée de poids, chaque poids étant une probabilité.

## En pratique

```python
import numpy as np

faces = np.arange(1, 7)
proba = np.full(6, 1 / 6)
print((faces * proba).sum())  # 3.5 : espérance du dé

rng = np.random.default_rng(0)
print(rng.choice(faces, 10).mean())  # moyenne observée, variable
```

## Pièges courants

- Attendre l'espérance à chaque tirage : un dé ne fait jamais 3,5, c'est une moyenne à long terme.
- Croire qu'elle existe toujours : la loi de Cauchy n'en a pas, vérifier la loi utilisée.

## À retenir

- Moyenne pondérée par les probabilités.
- Théorique, pas observée.
