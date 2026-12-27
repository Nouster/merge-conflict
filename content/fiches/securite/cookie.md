---
mot: COOKIE
titre: "Cookie"
niveau: 1
voir_aussi: [TRACKER, TOKEN, BROWSER]
docs:
  - titre: MDN – En-tête Set-Cookie
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Set-Cookie
defis:
  - affirmation: "Un cookie reste sur le serveur et n'est jamais envoyé par le navigateur."
    reponse: faux
    explication: "Il est stocké par le navigateur, qui le renvoie."
    phrase: "Un cookie est renvoyé automatiquement par le navigateur au site."
  - affirmation: "`HttpOnly` empêche JavaScript de lire le cookie."
    reponse: vrai
    explication: "Cela limite le vol de session par un script injecté."
    phrase: "Un cookie de session se protège avec HttpOnly, Secure et SameSite."
---

## Définition

Un **cookie** est une **petite donnée que le serveur demande au navigateur de garder** puis de renvoyer. Il sert à maintenir une session, des préférences ou à suivre la navigation.

## Analogie

Le ticket de vestiaire : on le présente pour être reconnu.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax
```

## Pièges courants

- Ranger un mot de passe dans un cookie.
- Oublier `HttpOnly` sur un cookie de session : un script peut alors le lire.

## À retenir

- Un cookie est renvoyé automatiquement par le navigateur au site.
- Un cookie de session se protège avec HttpOnly, Secure et SameSite.
