---
mot: SUNSET
titre: En-tête Sunset
niveau: 2
voir_aussi: [DEPRECIE, VERSIONING, ENTETE]
docs:
  - titre: RFC 8594 – The Sunset HTTP Header Field
    url: https://www.rfc-editor.org/rfc/rfc8594
defis:
  - affirmation: "`Sunset` indique quand une adresse a été créée."
    reponse: faux
    explication: "Il annonce quand elle disparaîtra."
    phrase: "`Sunset` annonce la date de fin d'une adresse."
  - affirmation: "Un client peut lire `Sunset` pour alerter ses développeurs."
    reponse: vrai
    explication: "Avant la coupure."
    phrase: "Un client peut le lire pour prévenir ses développeurs."
---

## Définition

L'en-tête **Sunset** annonce la **date** à laquelle une ressource ou une adresse **cessera** de répondre. Il accompagne souvent une dépréciation : les clients sont prévenus dans chaque réponse, pas seulement dans la doc.

## Analogie

L'affiche « Fermeture définitive le 31 mars » sur la vitrine.

## En pratique

```http
HTTP/1.1 200 OK
Sunset: Wed, 30 Jun 2027 23:59:59 GMT
Link: </v2/livres>; rel="successor-version"
```

## Pièges courants

- Couper une adresse sans avoir prévenu par `Sunset` ou dans la doc.
- Annoncer une date puis la dépasser sans rien dire.

## À retenir

- `Sunset` annonce la date de fin d'une adresse.
- Un client peut le lire pour prévenir ses développeurs.
