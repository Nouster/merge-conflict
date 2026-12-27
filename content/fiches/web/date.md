---
mot: DATE
titre: En-tête Date
niveau: 1
voir_aussi: [HEADER, RESPONSE, CACHE]
docs:
  - titre: MDN – En-tête Date
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Date
defis:
  - affirmation: "L'en-tête Date d'une réponse HTTP est toujours exprimé en GMT."
    reponse: vrai
    explication: "Une date HTTP est toujours exprimée en GMT, indépendamment du fuseau du serveur ou du client."
    phrase: "Mélanger fuseau local et GMT : une date HTTP est toujours en GMT."
  - affirmation: "L'en-tête Date mesure avec précision la durée d'une requête."
    reponse: faux
    explication: "Il indique seulement le moment de génération, et les horloges peuvent diverger."
    phrase: "Se fier à la date d'en-tête pour mesurer précisément le temps : les horloges peuvent diverger."
---

## Définition

L'en-tête HTTP **Date** indique le moment où la réponse a été générée. Il s'écrit toujours en **GMT**, jamais dans le fuseau local.

## Analogie

Le tampon de la poste sur une lettre : il indique quand elle a été envoyée.

## En pratique

```http
HTTP/1.1 200 OK
Date: Tue, 15 Nov 1994 08:12:31 GMT
```

## Pièges courants

- Se fier à la date d'en-tête pour mesurer précisément le temps : les horloges peuvent diverger.
- Mélanger fuseau local et GMT : une date HTTP est toujours en GMT.

## À retenir

- Date = moment de génération de la réponse, en GMT.
- Elle sert notamment au calcul de l'âge des caches.
