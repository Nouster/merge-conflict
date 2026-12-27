---
mot: REALM
titre: "Realm (Basic Auth)"
niveau: 2
voir_aussi: ["MODULE", "FLAG"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Le realm est un nom de zone que le navigateur peut afficher."
    reponse: vrai
    explication: "Il est présenté dans la fenêtre de connexion Basic."
    phrase: "Le realm est indiqué dans WWW-Authenticate."
  - affirmation: "Le realm contient la liste des rôles de l'utilisateur."
    reponse: faux
    explication: "Il ne décrit que le nom de la zone protégée."
    phrase: "Le realm n'est pas un utilisateur ni un rôle."
---

## Définition

Nom de **zone protégée** annoncé dans l'en-tête `WWW-Authenticate` ; le navigateur l'affiche au moment de demander le mot de passe.

## Analogie

Comme le nom d'un espace réservé indiqué sur la porte d'entrée.

## En pratique

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Basic realm="espace-admin"
```

## Pièges courants

- Le realm n'est pas un utilisateur ni un rôle.
- Il sert seulement à nommer une zone, pas à identifier quelqu'un.

## À retenir

- Le realm est indiqué dans WWW-Authenticate.
- Basic Auth encode le mot de passe en Base64, ce n'est pas un chiffrement.
