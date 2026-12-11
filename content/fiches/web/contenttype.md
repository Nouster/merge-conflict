---
mot: CONTENTTYPE
titre: En-tête Content-Type
niveau: 2
voir_aussi: [MIME, CORPS, ACCEPT]
docs:
  - titre: MDN – Content-Type
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Content-Type
defis:
  - affirmation: "`Content-Type` dit le format attendu en réponse."
    reponse: faux
    explication: "C'est le rôle d'`Accept`."
    phrase: "`Content-Type` dit le format du corps envoyé ; `Accept` dit le format voulu."
  - affirmation: "Une requête POST avec un corps JSON doit l'annoncer."
    reponse: vrai
    explication: "`Content-Type: application/json`."
    phrase: "Un corps JSON s'annonce avec `application/json`."
---

## Définition

**Content-Type** annonce le **format du corps** du message qui le porte : `application/json`, `text/html; charset=utf-8`… Il sert dans les deux sens : le client l'envoie avec un corps de requête, le serveur avec sa réponse.

## Analogie

L'étiquette « fragile, verre » sur un colis : elle dit ce qu'il contient.

## En pratique

```http
POST /livres HTTP/1.1
Content-Type: application/json

{"titre": "Dune"}
```

## Pièges courants

- Confondre `Content-Type` (ce que j'envoie) et `Accept` (ce que je veux recevoir).
- Envoyer du JSON annoncé en `text/plain` : le serveur ne le lit pas.

## À retenir

- `Content-Type` dit le format du corps envoyé ; `Accept` dit le format voulu.
- Un corps JSON s'annonce avec `application/json`.
