---
mot: DOMAIN
titre: "Attribut Domain d'un cookie"
niveau: 2
voir_aussi: [COOKIE, SAMESITE]
docs:
  - titre: "MDN – Guide : cookies HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
defis:
  - affirmation: "Sans attribut `Domain`, le cookie reste limité à l'hôte qui l'a posé."
    reponse: vrai
    explication: "Seul un attribut Domain élargit la portée du cookie."
    phrase: "Sans attribut `Domain`, le cookie reste limité à l'hôte qui l'a posé."
  - affirmation: "Avec `Domain=exemple.fr`, le cookie n'est jamais envoyé aux sous-domaines."
    reponse: faux
    explication: "Les sous-domaines sont inclus : c'est justement l'effet de Domain."
    phrase: "Avec `Domain`, le cookie part aussi vers les sous-domaines du domaine indiqué."
---

## Définition

L'attribut **`Domain`** d'un cookie indique le domaine qui le reçoit : avec `Domain=exemple.fr`, le cookie part vers `exemple.fr` et ses sous-domaines. Sans cet attribut, il reste limité à l'hôte exact qui l'a posé.

## Analogie

Une clé de bâtiment : sans mention, elle n'ouvre que la porte d'un appartement ; avec « immeuble », toutes les portes du bâtiment.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: sid=abc123; Domain=exemple.fr; Path=/; Secure
```

## Pièges courants

- Mettre `Domain=exemple.fr` pour partager le cookie avec `app.exemple.fr` : tous les sous-domaines le reçoivent.
- Un cookie ne peut pas viser un domaine qui n'est pas le sien : le navigateur le refuse.

## À retenir

- Sans attribut `Domain`, le cookie reste limité à l'hôte qui l'a posé.
- Avec `Domain`, le cookie part aussi vers les sous-domaines du domaine indiqué.
