---
mot: ARM
titre: "Bras d'un bandit"
niveau: 1
voir_aussi: [AGENT, REWARD]
docs:
  - titre: "Wikipedia – Multi-armed bandit"
    url: https://en.wikipedia.org/wiki/Multi-armed_bandit
defis:
  - affirmation: "Un seul essai suffit pour connaître la valeur d'un bras."
    reponse: faux
    explication: "Les gains sont aléatoires."
    phrase: "Abandonner un bras après un seul échec : accumuler plusieurs essais avant de juger."
  - affirmation: "Un bandit doit arbitrer entre explorer de nouveaux bras et exploiter le meilleur."
    reponse: vrai
    explication: "C'est le cœur du problème."
    phrase: "Dilemme : explorer ou exploiter."
---

## Définition

Dans un problème de bandit, un **arm** est **une des options que l'on peut essayer**. Il faut découvrir la plus payante tout en perdant le moins d'essais sur les autres.

## Analogie

Plusieurs restaurants nouveaux : retourner au favori ou en tester un autre ?

## En pratique

```python
import random

chances = {"A": 0.3, "B": 0.6}
bras = random.choice(list(chances))       # on tire un bras
gain = random.random() < chances[bras]    # il paie ou non
print(bras, gain)
```

## Pièges courants

- Abandonner un bras après un seul échec : accumuler plusieurs essais avant de juger.
- Ne jouer que le meilleur connu : garder une part d'exploration.

## À retenir

- Un bras = une option.
- Dilemme : explorer ou exploiter.
