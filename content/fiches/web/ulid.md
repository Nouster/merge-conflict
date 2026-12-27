---
mot: "ULID"
titre: "Identifiant ULID"
niveau: 2
voir_aussi: [SEQUENTIAL, PREFIX]
docs:
  - titre: Documentation officielle
    url: https://github.com/ulid/spec
defis:
  - reponse: vrai
    affirmation: "Un ULID de 26 caractères s'écrit en base 32 Crockford."
    explication: "L'ULID encode l'horodatage en tête, ce qui permet le tri."
    phrase: "Un ULID de 26 caractères s'écrit en base 32 Crockford."
  - reponse: faux
    affirmation: "Un ULID est un UUID de version 1."
    explication: "L'ULID est un format distinct de l'UUID, avec un horodatage en tête."
    phrase: "Ne pas confondre ULID et UUID : l'ULID commence par un horodatage, l'UUID v4 est aléatoire."
---

## Définition

Un **ULID** est un identifiant de 26 caractères encodés en base 32 Crockford, dont les premiers caractères encodent l'horodatage. Il se trie donc dans l'ordre de création, contrairement à un UUID aléatoire.

## Analogie

C'est un numéro de ticket qui commence par l'heure d'arrivée : les tickets se rangent naturellement dans l'ordre.

## En pratique

```text
01ARZ3NDEKTSV4RRFFQ69G5FAV
01ARZ3NDEKTSV4RRFFQ69G5FAW
```

## Pièges courants

- Ne pas confondre ULID et UUID : l'ULID commence par un horodatage, l'UUID v4 est aléatoire.
- Un ULID n'est pas secret : son horodatage révèle l'heure de création.

## À retenir

- Un ULID commence par un horodatage sur 48 bits, ce qui le rend triable.
- Un ULID de 26 caractères s'écrit en base 32 Crockford.
