---
mot: PATH
titre: Attribut Path
niveau: 2
voir_aussi: [PREFIXE, SECURE, SAMESITE]
docs:
  - titre: MDN – Set-Cookie
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Set-Cookie
defis:
  - affirmation: "L'attribut Path isole un cookie des autres pages du site."
    reponse: faux
    explication: "Ce n'est pas une frontière de sécurité."
    phrase: "Path n'est pas une frontière de sécurité."
  - affirmation: "Path limite les adresses auxquelles le cookie est envoyé."
    reponse: vrai
    explication: "Utile pour réduire l'envoi."
    phrase: "Il limite les adresses auxquelles le cookie est envoyé."
---

## Définition

L'attribut **Path** limite l'envoi d'un cookie aux adresses qui commencent par un chemin : `Path=/admin`. Il réduit les envois inutiles, mais ce **n'est pas** une protection : une page du même site, sous un autre chemin, peut quand même lire le cookie par d'autres moyens.

## Analogie

Un badge qui n'ouvre que le couloir B : les gens du couloir A sont pourtant dans le même bâtiment.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: prefs=compact; Path=/admin; Secure
```

## Pièges courants

- Compter sur Path pour cacher un cookie sensible au reste du site.
- Oublier `Path=/` sur un cookie de session et ne plus le recevoir sur certaines pages.

## À retenir

- Path n'est pas une frontière de sécurité.
- Il limite les adresses auxquelles le cookie est envoyé.
