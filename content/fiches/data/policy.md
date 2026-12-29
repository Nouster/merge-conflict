---
mot: POLICY
titre: "Policy (politique)"
niveau: 2
voir_aussi: [REWARD, AGENT]
docs:
  - titre: "Google ML Glossary – Reinforcement learning"
    url: https://developers.google.com/machine-learning/glossary/rl
defis:
  - affirmation: "Une politique peut donner des probabilités d'actions."
    reponse: vrai
    explication: "Elle n'est pas forcément déterministe."
    phrase: "La policy est la **stratégie de l'agent : elle associe à chaque état une action, ou des probabilités d'actions**."
  - affirmation: "La policy est la note reçue après une action."
    reponse: faux
    explication: "C'est la récompense."
    phrase: "La récompense dit ce qui est bien ; la policy dit quoi faire."
---

## Définition

La policy est la **stratégie de l'agent : elle associe à chaque état une action, ou des probabilités d'actions**. La récompense dit ce qui est bien ; la policy dit quoi faire.

## Analogie

Les réflexes d'un conducteur : feu rouge, freiner ; route libre, avancer.

## En pratique

```python
import random

politique = {"feu_rouge": "freiner", "feu_vert": "avancer"}

def agir(etat, exploration=0.1):
    if random.random() < exploration:       # essayer autre chose
        return random.choice(["freiner", "avancer"])
    return politique[etat]                  # suivre la politique

print(agir("feu_rouge", exploration=0))
```

## Pièges courants

- Confondre la politique et la récompense : la récompense note, la politique décide.
- Ne jamais explorer : l'agent répète sa première bonne idée, il doit parfois essayer autre chose.

## À retenir

- État en entrée, action en sortie.
- Apprise pour maximiser la récompense cumulée.
