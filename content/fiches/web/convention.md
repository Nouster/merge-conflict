---
mot: CONVENTION
titre: Convention de nommage
niveau: 2
voir_aussi: [KEBAB, PLURIEL, MINUSCULE]
docs:
  - titre: Microsoft – Bonnes pratiques de conception d'API web
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design
defis:
  - affirmation: "Chaque équipe d'une API peut choisir sa propre convention."
    reponse: faux
    explication: "L'API doit parler d'une seule voix."
    phrase: "Une seule convention pour toute l'API, pour qu'elle reste prévisible."
  - affirmation: "Une convention écrite se vérifie automatiquement."
    reponse: vrai
    explication: "Un linter de description d'API peut la contrôler."
    phrase: "Une convention écrite peut être vérifiée par un outil."
---

## Définition

Une **convention** est une règle commune, appliquée à **toutes** les adresses d'une API : pluriel, minuscules, tirets, pas de verbe. Elle rend l'API **prévisible** : qui connaît une adresse devine les autres.

## Analogie

Le code de la route : la même règle partout, donc personne n'hésite au carrefour.

## En pratique

```yaml
# Extrait de description OpenAPI : mêmes règles partout
paths:
  /livres: {}
  /livres/{id}: {}
  /bons-de-commande: {}
```

## Pièges courants

- Laisser chaque équipe nommer à sa façon : `/Livres`, `/client_list`, `/getOrders`.
- Écrire la convention sans la faire vérifier.

## À retenir

- Une seule convention pour toute l'API, pour qu'elle reste prévisible.
- Une convention écrite peut être vérifiée par un outil.
