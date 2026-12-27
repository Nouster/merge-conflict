---
mot: SUBJECT
titre: Sujet (subject)
niveau: 2
voir_aussi: [RESOURCE, AUDIENCE, CLAIM]
docs:
  - titre: RFC 7519 – JSON Web Token
    url: https://www.rfc-editor.org/rfc/rfc7519
defis:
  - affirmation: "Le sujet d'un contrôle d'accès est la ressource protégée."
    reponse: faux
    explication: "Le sujet est celui qui demande."
    phrase: "Le sujet agit ; la ressource subit."
  - affirmation: "Un programme peut être un sujet."
    reponse: vrai
    explication: "Un service qui appelle une API en est un."
    phrase: "Le sujet peut être une personne ou une machine."
---

## Définition

Le **sujet** est **l'entité qui demande un accès** : personne, service ou processus. Une décision d'autorisation répond à la question : ce sujet peut-il faire cette action sur cette ressource ?

## Analogie

À la bibliothèque, le lecteur qui demande un livre est le sujet ; le livre est la ressource.

## En pratique

```json
{
  "sujet": "user-42",
  "action": "lire",
  "ressource": "facture-1007"
}
```

## Pièges courants

- Croire l'identifiant du sujet envoyé dans le corps de la requête au lieu de le tirer de la session.

## À retenir

- Le sujet agit ; la ressource subit.
- Le sujet peut être une personne ou une machine.
- Sujet, action, ressource.
- L'identité du sujet vient de l'authentification.
