---
mot: TEMPERATURE
titre: "Température"
niveau: 3
voir_aussi: [SOFTPLUS, SFT, STREAM]
docs:
  - titre: "Google – ML Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "La température divise les logits avant le softmax."
    reponse: vrai
    explication: "Elle règle l'écart entre les probabilités."
    phrase: "La température est **le nombre qui divise les logits avant le softmax pour régler la part de hasard**."
  - affirmation: "À température 0, les réponses d'un service sont forcément identiques."
    reponse: faux
    explication: "Des écarts restent possibles."
    phrase: "Croire qu'à 0 les réponses sont toujours identiques : des écarts restent possibles côté service."
---

## Définition

La température est **le nombre qui divise les logits avant le softmax pour régler la part de hasard**. Basse, elle favorise le plus probable ; haute, elle diversifie.

## Analogie

Un curseur d'audace : au minimum, on commande toujours son plat habituel.

## En pratique

```python
import numpy as np

def probas(logits, t):
    z = np.array(logits) / t     # la température
    e = np.exp(z - z.max())
    return (e / e.sum()).round(3)

for t in (0.2, 1.0, 5.0):
    print(t, probas([2.0, 1.0, 0.0], t))
```

## Pièges courants

- Croire qu'à 0 les réponses sont toujours identiques : des écarts restent possibles côté service.
- Monter la température pour obtenir des faits plus justes : elle ajoute du hasard, pas du savoir.

## À retenir

- Basse : prudent. Haute : varié.
- Elle ne change pas l'ordre des probabilités.
