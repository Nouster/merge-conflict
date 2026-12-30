---
mot: REWARD
titre: "Récompense"
niveau: 1
voir_aussi: [AGENT, ONLINE]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "Une récompense mal définie peut produire des comportements absurdes."
    reponse: vrai
    explication: "L'agent exploite ce qu'on mesure."
    phrase: "Mal définie, elle produit des comportements absurdes."
  - affirmation: "Un agent devine l'intention réelle derrière la récompense."
    reponse: faux
    explication: "Il ne voit que le chiffre."
    phrase: "Croire que l'agent comprend votre intention : il optimise la récompense écrite, failles comprises."
---

## Définition

La récompense est **le signal chiffré qu'un agent reçoit après une action** en apprentissage par renforcement. L'agent cherche à maximiser le total obtenu sur la durée.

## Analogie

Dresser un chien avec des friandises : il répète ce qui en rapporte, même si ce n'est pas ce que vous vouliez.

## En pratique

```python
rewards = {"gauche": 0.0, "droite": 1.0}
values = {"gauche": 0.0, "droite": 0.0}
for action, reward in rewards.items():
    values[action] += 0.5 * (reward - values[action])  # apprend du signal
print(max(values, key=values.get))
```

## Pièges courants

- Croire que l'agent comprend votre intention : il optimise la récompense écrite, failles comprises.
- Ne viser que le gain immédiat : ce qui compte est le cumul sur la durée.

## À retenir

- Récompense = signal de réussite.
- Mal définie, elle produit des comportements absurdes.
