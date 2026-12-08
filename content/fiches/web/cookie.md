---
mot: COOKIE
titre: Cookie
niveau: 2
voir_aussi: [SESSION, STATELESS]
docs:
  - titre: MDN – Cookies HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Cookies
defis:
  - affirmation: "L'utilisateur ne peut pas lire ni modifier ses cookies."
    reponse: faux
    explication: "Ils sont stockés dans son navigateur : il peut les lire et les changer."
    phrase: "Stocker des données sensibles en clair dans un cookie : l'utilisateur peut le lire et le modifier."
  - affirmation: "Le navigateur renvoie le cookie tout seul au même site."
    reponse: vrai
    explication: "À chaque requête, dans l'en-tête Cookie."
    phrase: "Gardé par le navigateur, renvoyé tout seul."
---

## Définition

Un **cookie** est un petit texte que le serveur dépose avec l'en-tête `Set-Cookie`, que le **navigateur garde** et qu'il **renvoie automatiquement** au même site à chaque requête, dans l'en-tête `Cookie`. Il transporte souvent l'identifiant de session.

## Analogie

Le tampon sur la main à l'entrée d'un concert : tu le montres à chaque retour, sans redonner ton billet.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: session=a3f9c2; HttpOnly; Secure; SameSite=Lax

GET /panier HTTP/1.1
Host: www.exemple.fr
Cookie: session=a3f9c2
```

## Pièges courants

- Stocker des données sensibles en clair dans un cookie : l'utilisateur peut le lire et le modifier.
- Oublier `HttpOnly` : un script injecté dans la page peut lire le cookie de session.

## À retenir

- Gardé par le navigateur, renvoyé tout seul.
- `Set-Cookie` pour le déposer, `Cookie` pour le renvoyer.
- `HttpOnly` et `Secure` pour un cookie de session.
