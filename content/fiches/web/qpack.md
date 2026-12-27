---
mot: QPACK
titre: "Compression d'en-têtes HTTP/3"
niveau: 3
voir_aussi: [ACK]
docs:
  - titre: "RFC 9204 – QPACK"
    url: https://www.rfc-editor.org/rfc/rfc9204
defis:
  - affirmation: "QPACK est la compression d'en-têtes de HTTP/3 et évite le blocage de la tête de ligne."
    reponse: vrai
    explication: "Ses flux dédiés séparent les mises à jour de table du trafic des requêtes."
    phrase: "Croire que QPACK est HPACK : il est conçu pour QUIC et évite le blocage de la tête de ligne."
  - affirmation: "HTTP/2 utilise QPACK pour compresser ses en-têtes."
    reponse: faux
    explication: "HTTP/2 utilise HPACK ; QPACK est propre à HTTP/3."
    phrase: "Penser que la compression d'en-têtes ne concerne que HTTP/2 : HTTP/3 utilise QPACK."
---

## Définition

**QPACK** compresse les en-têtes HTTP/3 à l'aide de tables dynamiques partagées. Il utilise des flux dédiés pour que la compression ne bloque pas les requêtes sur QUIC.

## Analogie

Un dictionnaire de raccourcis que l'émetteur et le récepteur mettent à jour ensemble, sur une voie séparée.

## En pratique

```text
:method: GET
:path: /api/commandes
accept: application/json
```

## Pièges courants

- Croire que QPACK est HPACK : il est conçu pour QUIC et évite le blocage de la tête de ligne.
- Penser que la compression d'en-têtes ne concerne que HTTP/2 : HTTP/3 utilise QPACK.

## À retenir

- QPACK est la compression d'en-têtes de HTTP/3.
- Ses flux dédiés évitent qu'une mise à jour bloque toute la connexion.
