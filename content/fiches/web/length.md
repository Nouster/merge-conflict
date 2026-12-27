---
mot: LENGTH
titre: Content-Length
niveau: 1
voir_aussi: [CONTENT, HEADER, RESPONSE]
docs:
  - titre: MDN – En-tête Content-Length
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Length
defis:
  - affirmation: "Content-Length se compte en octets, pas en caractères."
    reponse: vrai
    explication: "Une lettre accentuée peut occuper plusieurs octets en UTF-8."
    phrase: "Compter des caractères au lieu d'octets : le « é » en UTF-8 occupe deux octets."
  - affirmation: "Une valeur fausse de Content-Length n'a jamais d'effet sur la réponse."
    reponse: faux
    explication: "Une valeur trop petite ou trop grande fausse la lecture du corps par le client."
    phrase: "Oublier qu'une valeur fausse peut couper ou bloquer la réponse : le navigateur attend ou tronque selon le cas."
---

## Définition

L'en-tête **Content-Length** indique la taille du corps d'un message, en **octets**. Le destinataire sait ainsi où le corps se termine.

## Analogie

Une boîte annotée « 12 pièces » : on sait quand elle est complète et quand l'ouvrir.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/plain
Content-Length: 5

Salut
```

## Pièges courants

- Compter des caractères au lieu d'octets : le « é » en UTF-8 occupe deux octets.
- Oublier qu'une valeur fausse peut couper ou bloquer la réponse : le navigateur attend ou tronque selon le cas.

## À retenir

- Content-Length donne une taille en octets.
- Octets, pas caractères.
