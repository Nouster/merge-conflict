---
mot: SEARCH
titre: SEARCH
niveau: 1
voir_aussi: [REST, HISTORY]
docs:
  - titre: RFC 5323 – WebDAV SEARCH
    url: https://www.rfc-editor.org/rfc/rfc5323
defis:
  - affirmation: "SEARCH vient de WebDAV, pas du cœur de HTTP."
    reponse: vrai
    explication: "La méthode est définie par l'extension WebDAV, dans la RFC 5323."
    phrase: "SEARCH vient de WebDAV, pas du cœur de HTTP."
  - affirmation: "Le critère de recherche de SEARCH voyage dans l'URL."
    reponse: faux
    explication: "SEARCH transporte le critère dans le corps, comme un document XML."
    phrase: "Mettre le critère dans l'URL comme pour GET : SEARCH le transporte dans le corps."
---

## Définition

**SEARCH** est une méthode HTTP de l'extension WebDAV (RFC 5323) : elle envoie une requête de recherche sur une ressource, avec le critère dans le corps de la requête.

## Analogie

Donner au bibliothécaire un critère écrit sur papier, pas seulement l'adresse du rayon.

## En pratique

```text
SEARCH /documents/ HTTP/1.1
Host: exemple.fr
Content-Type: application/xml
```

## Pièges courants

- Croire que SEARCH marche partout : beaucoup de serveurs ne l'acceptent pas hors WebDAV.
- Mettre le critère dans l'URL comme pour GET : SEARCH le transporte dans le corps.

## À retenir

- SEARCH vient de WebDAV, pas du cœur de HTTP.
- Le critère de recherche voyage dans le corps de la requête.
