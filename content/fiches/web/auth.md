---
mot: AUTH
titre: Authentification
niveau: 1
voir_aussi: [LOGIN, REFRESH]
docs:
  - titre: MDN – Authentification (glossaire)
    url: https://developer.mozilla.org/en-US/docs/Glossary/Authentication
defis:
  - affirmation: "Un 403 peut arriver alors que l'utilisateur est bien identifié."
    reponse: vrai
    explication: "Le serveur a reconnu la personne mais refuse l'accès à cette ressource."
    phrase: "Confondre 401 et 403 : le 401 demande de s'identifier, le 403 refuse même après identification."
  - affirmation: "Authentifier et autoriser désignent exactement la même étape."
    reponse: faux
    explication: "L'authentification vérifie l'identité, l'autorisation vérifie les droits."
    phrase: "Authentifier = prouver qui l'on est."
---

## Définition

L'**authentification** vérifie l'identité de la personne ou de l'application qui fait la requête. Elle répond à « qui es-tu ? » et précède l'autorisation, qui répond à « as-tu le droit de faire ceci ? ».

## Analogie

Présenter sa carte d'identité à l'entrée, avant de savoir quelles portes on peut ouvrir.

## En pratique

```http
GET /profil HTTP/1.1
Authorization: Bearer eyJhbGciOi...
```

## Pièges courants

- Confondre 401 et 403 : le 401 demande de s'identifier, le 403 refuse même après identification.
- Mettre des identifiants dans l'URL : ils finissent dans les historiques et les journaux.

## À retenir

- Authentifier = prouver qui l'on est.
- Autoriser = décider de ce que l'on a le droit de faire.
