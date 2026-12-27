---
mot: TOKEN
titre: TOKEN
niveau: 2
voir_aussi: [PASSWORD, LOGIN, USER]
docs:
  - titre: RFC 6750 – Bearer Token Usage
    url: https://www.rfc-editor.org/rfc/rfc6750
defis:
  - affirmation: "Un jeton n'expire jamais si on le garde."
    reponse: faux
    explication: "Un jeton est en général limité dans le temps."
    phrase: "Croire qu'un jeton expiré reste valable : après expiration, la connexion doit être renouvelée."
  - affirmation: "Un jeton prouve une identité à la place d'un mot de passe."
    reponse: vrai
    explication: "Il est présenté à chaque requête à la place du mot de passe."
    phrase: "Un jeton prouve une identité à la place d'un mot de passe."
---

## Définition

Un **jeton** (token) est une chaîne qui prouve l'identité d'un utilisateur ou d'une application à la place du mot de passe ; il expire en général après un délai. Côté serveur, on ne garde pas le jeton en clair, mais une empreinte.

## Analogie

Un ticket de cinéma : il prouve qu'on a payé, mais seulement pour une séance et une durée données.

## En pratique

```text
Authorization: Bearer <jeton>
```

## Pièges courants

- Mettre le jeton dans une URL ou dans le code : il devient visible et peut être copié.
- Croire qu'un jeton expiré reste valable : après expiration, la connexion doit être renouvelée.

## À retenir

- Un jeton prouve une identité à la place d'un mot de passe.
- Il expire, et se renouvelle.
