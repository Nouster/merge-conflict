---
mot: COMPOSE
titre: "Compose (enchaîner et assembler)"
niveau: 3
voir_aussi: [PIPE, LOADER]
docs:
  - titre: "Docker – Compose"
    url: https://docs.docker.com/compose/
defis:
  - affirmation: "Compose applique les transformations dans l'ordre de la liste."
    reponse: vrai
    explication: "L'ordre fait partie du pipeline."
    phrase: "Un `Compose` **applique ses étapes l'une après l'autre, dans l'ordre de la liste**."
  - affirmation: "Avec Docker Compose, depends_on garantit par défaut que le service est prêt à répondre."
    reponse: faux
    explication: "Il attend le démarrage, pas la disponibilité."
    phrase: "Croire que `depends_on` attend un service prêt : par défaut il n'attend que son démarrage, ajoutez un healthcheck et la condition `service_healthy`."
---

## Définition

Composer, c'est **assembler plusieurs briques en un seul objet** : des fonctions, des transformations d'images ou les conteneurs d'une application. On décrit l'assemblage une fois. Un `Compose` **applique ses étapes l'une après l'autre, dans l'ordre de la liste**.

## Analogie

Une recette : la liste des étapes, toujours suivies dans le même ordre.

## En pratique

```python
from functools import reduce

def compose(*etapes):
    # chaque étape reçoit la sortie de la précédente
    return lambda x: reduce(lambda acc, f: f(acc), etapes, x)

nettoyer = compose(str.strip, str.lower, str.split)
print(nettoyer("  Bonjour le RAG  "))
```

## Pièges courants

- Croire que `depends_on` attend un service prêt : par défaut il n'attend que son démarrage, ajoutez un healthcheck et la condition `service_healthy`.
- Recopier la préparation des données à la main en production : réutilisez le même assemblage qu'à l'entraînement, sans les augmentations aléatoires.

## À retenir

- Une liste d'étapes devient un seul objet.
- L'ordre compte.
- En Docker, un fichier YAML décrit toute la pile.
