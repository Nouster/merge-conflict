---
mot: GRANT
titre: "Type d'autorisation"
niveau: 2
voir_aussi: [CLAIM, AUDIENCE]
docs:
  - titre: "MDN – Glossaire : Authentication"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Authentication
defis:
  - affirmation: "Le grant est la procédure qui permet d'obtenir le jeton, le jeton en est le résultat."
    reponse: vrai
    explication: "Le grant décrit comment le client obtient l'autorisation ; le jeton est ce qu'il reçoit."
    phrase: "Confondre le grant et le jeton : le grant est la procédure, le jeton est le résultat."
  - affirmation: "Le grant mot de passe est le choix recommandé pour une application neuve."
    reponse: faux
    explication: "Les bonnes pratiques OAuth le déconseillent."
    phrase: "Utiliser le grant mot de passe dans une application neuve : la bonne pratique le déconseille."
---

## Définition

Un **grant** (type d'autorisation) est la procédure qu'un client suit dans OAuth 2.0 pour obtenir un jeton d'accès. Le plus courant est le code d'autorisation, qui passe par une redirection vers le fournisseur d'identité.

## Analogie

Le guichet qui délivre un badge après avoir vérifié une pièce d'identité : la vérification est la procédure, le badge le résultat.

## En pratique

```http
POST /oauth/token HTTP/1.1
Host: auth.exemple.fr
Content-Type: application/x-www-form-urlencoded
```

## Pièges courants

- Confondre le grant et le jeton : le grant est la procédure, le jeton est le résultat.
- Utiliser le grant mot de passe dans une application neuve : la bonne pratique le déconseille.

## À retenir

- Un grant est une méthode d'obtention de jeton.
- Le code d'autorisation est le plus courant.
