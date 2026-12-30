---
mot: SAMESITE
titre: "Attribut SameSite d'un cookie"
niveau: 2
voir_aussi: [COOKIE, DOMAIN]
docs:
  - titre: "MDN – Guide : cookies HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
defis:
  - affirmation: "`None` autorise l'envoi tiers, à condition d'ajouter `Secure`."
    reponse: vrai
    explication: "Sans Secure, le navigateur refuse le cookie SameSite=None."
    phrase: "`None` autorise l'envoi tiers, à condition d'ajouter `Secure`."
  - affirmation: "`SameSite=Strict` envoie le cookie depuis un lien venant d'un autre site."
    reponse: faux
    explication: "Strict bloque justement cet envoi."
    phrase: "`SameSite=Strict` coupe aussi le cookie quand on arrive depuis un lien externe vers le site."
---

## Définition

L'attribut **`SameSite`** décide si le navigateur envoie le cookie lors d'une requête venant d'un autre site. Il prend `Strict`, `Lax` ou `None`.

## Analogie

Un badge valable seulement dans son propre bâtiment (`Strict`), dans les espaces communs (`Lax`), ou partout (`None`).

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: session=abc123; Secure; HttpOnly; SameSite=Lax
```

## Pièges courants

- `SameSite=None` exige `Secure` : sans HTTPS, le navigateur rejette le cookie.
- `SameSite=Strict` coupe aussi le cookie quand on arrive depuis un lien externe vers le site.

## À retenir

- `Lax` envoie le cookie lors d'une navigation par lien, pas dans une requête tierce.
- `None` autorise l'envoi tiers, à condition d'ajouter `Secure`.
