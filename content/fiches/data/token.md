---
mot: TOKEN
titre: "Token"
niveau: 2
voir_aussi: [STOPWORD, ONEHOT]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "Le découpage en tokens dépend de l'outil choisi."
    reponse: vrai
    explication: "Chaque tokenizer a ses règles."
    phrase: "Ce que vaut un token dépend du tokenizer choisi, pas de la langue seule."
  - affirmation: "Un token correspond toujours à un mot entier."
    reponse: faux
    explication: "Il peut n'en être qu'un fragment."
    phrase: "Croire qu'un token vaut toujours un mot : un mot rare est souvent coupé en plusieurs sous-mots."
---

## Définition

Un token est **l'unité de texte qu'un programme manipule après découpage** : un mot, un morceau de mot, un signe de ponctuation. Ce que vaut un token dépend du tokenizer choisi, pas de la langue seule.

## Analogie

Des briques de construction : certaines sont des mots entiers, d'autres des fragments qu'on assemble.

## En pratique

```python
import re

phrase = "Les modèles lisent des tokens, pas des phrases."
tokens = re.findall(r"\w+|[^\w\s]", phrase.lower())  # découpage naïf
print(tokens)
print(len(tokens))  # différent du nombre de mots
```

## Pièges courants

- Croire qu'un token vaut toujours un mot : un mot rare est souvent coupé en plusieurs sous-mots.
- Découper entraînement et production différemment : réutiliser le même tokenizer des deux côtés.

## À retenir

- Unité issue du découpage d'un texte.
- Le tokenizer décide où l'on coupe.
