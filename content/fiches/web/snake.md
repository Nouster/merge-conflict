---
mot: "SNAKE"
titre: "snake_case"
niveau: 2
voir_aussi: [CAMEL, PREFIX]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Snake_case
defis:
  - reponse: vrai
    affirmation: "Le guide PEP 8 de Python recommande le snake_case pour les variables et les fonctions."
    explication: "PEP 8 recommande le snake_case pour les variables et les fonctions Python."
    phrase: "Le guide PEP 8 de Python recommande le snake_case pour les variables et les fonctions."
  - reponse: faux
    affirmation: "Le snake_case utilise une majuscule à chaque nouveau mot, comme userId."
    explication: "Le snake_case sépare les mots par des tirets bas, pas par des majuscules."
    phrase: "Ne pas confondre snake_case et camelCase : le premier sépare par un tiret bas, le second par une majuscule."
---

## Définition

Le **snake_case** écrit les mots en minuscules séparés par des tirets bas, comme `user_id`. Il est courant en Python, en SQL et pour les champs JSON de certaines API.

## Analogie

C'est comme des mots alignés avec des tirets bas : le tiret bas remplace l'espace.

## En pratique

```json
{
  "user_id": 42,
  "created_at": "2026-01-01T10:00:00Z"
}
```

## Pièges courants

- Ne pas confondre snake_case et camelCase : le premier sépare par un tiret bas, le second par une majuscule.
- Mélanger snake_case et camelCase dans une même API surprend les clients.

## À retenir

- Le snake_case sépare les mots par des tirets bas.
- Le guide PEP 8 de Python recommande le snake_case pour les variables et les fonctions.
