---
mot: AGENT
titre: "Agent"
niveau: 1
voir_aussi: [REWARD, ARM]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "Un agent devine toujours l'intention derrière la récompense qu'on lui donne."
    reponse: faux
    explication: "Il optimise la récompense telle qu'elle est écrite."
    phrase: "Récompenser un indicateur facile à tricher : vérifier que la récompense décrit bien le but."
  - affirmation: "Un agent apprend à partir des récompenses que ses actions lui rapportent."
    reponse: vrai
    explication: "C'est la boucle de base."
    phrase: "Observer, agir, recevoir une récompense."
---

## Définition

En apprentissage par renforcement, l'**agent** est **celui qui choisit les actions**. Il observe son environnement, agit, et ajuste son comportement pour gagner plus de récompenses.

## Analogie

Un chiot qui découvre qu'en s'asseyant il obtient une friandise.

## En pratique

```python
import random

gains = {"gauche": 0.2, "droite": 0.8}
action = random.choice(list(gains))  # l'agent choisit
recompense = gains[action]           # le monde répond
print(action, recompense)
```

## Pièges courants

- Récompenser un indicateur facile à tricher : vérifier que la récompense décrit bien le but.
- Ne jamais explorer : essayer parfois autre chose que la meilleure action connue.

## À retenir

- Observer, agir, recevoir une récompense.
- Il apprend par essais et erreurs.
