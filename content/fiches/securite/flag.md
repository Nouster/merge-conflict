---
mot: FLAG
titre: Attribut (flag) de cookie
niveau: 2
voir_aussi: [HTTPONLY, SECURE, SAMESITE]
docs:
  - titre: MDN – Set-Cookie
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
defis:
  - affirmation: "Les cookies sont protégés sans qu'on pose aucun attribut."
    reponse: faux
    explication: "Secure et HttpOnly doivent être demandés."
    phrase: "Les protections d'un cookie se déclarent."
  - affirmation: "HttpOnly et Secure sont des attributs sans valeur."
    reponse: vrai
    explication: "Leur seule présence les active."
    phrase: "Ce sont des drapeaux présents ou absents."
---

## Définition

Un **flag** est un **drapeau activé ou non**. Sur un cookie, `Secure` et `HttpOnly` sont des attributs sans valeur qui restreignent son usage.

## Analogie

Les autocollants « fragile » ou « ne pas ouvrir » : leur présence change la façon de traiter le colis.

## En pratique

```http
HTTP/1.1 200 OK
Set-Cookie: sid=abc123; Secure; HttpOnly; SameSite=Lax; Path=/
```

## Pièges courants

- Poser les drapeaux sur certains cookies de session et pas tous.
- Croire que HttpOnly chiffre le cookie.

## À retenir

- Les protections d'un cookie se déclarent.
- Ce sont des drapeaux présents ou absents.
- Secure : HTTPS seulement.
- HttpOnly : invisible au JavaScript.
