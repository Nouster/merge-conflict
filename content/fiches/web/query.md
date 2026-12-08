---
mot: QUERY
titre: Query string
niveau: 2
voir_aussi: [PAGINATION, RESSOURCE, ENDPOINT]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "L'identifiant d'une ressource se met de préférence dans la query string."
    reponse: faux
    explication: "Il va dans le chemin : /livres/42 plutôt que /livres?id=42."
    phrase: "Mettre l'identifiant dans la query string (`/livres?id=42`) au lieu du chemin (`/livres/42`)."
  - affirmation: "Un & non encodé dans une valeur coupe le paramètre en deux."
    reponse: vrai
    explication: "Il faut l'encoder en %26."
    phrase: "Oublier d'encoder les valeurs : un `&` dans un titre coupe le paramètre en deux."
---

## Définition

La **query string** est la partie de l'URL après le « ? » : des paires `clé=valeur` séparées par `&`. Elle sert à **filtrer, trier ou paginer** une collection, alors que le chemin **désigne** la ressource.

## Analogie

Au rayon d'un magasin (le chemin), tu précises « taille M, en bleu, du moins cher au plus cher » (la query string).

## En pratique

```http
GET /livres?auteur=Hugo&tri=annee&ordre=desc HTTP/1.1
Host: api.exemple.fr
```

## Pièges courants

- Mettre l'identifiant dans la query string (`/livres?id=42`) au lieu du chemin (`/livres/42`).
- Oublier d'encoder les valeurs : un `&` dans un titre coupe le paramètre en deux.

## À retenir

- Après « ? », des paires clé=valeur séparées par &.
- Le chemin désigne, la query string filtre.
