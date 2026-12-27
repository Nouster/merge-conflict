---
mot: NOTICE
titre: "Avis non bloquant"
niveau: 2
voir_aussi: [ERRORCODE, CONTRACT]
docs:
  - titre: "RFC 8594 – En-tête Sunset"
    url: https://www.rfc-editor.org/rfc/rfc8594
defis:
  - affirmation: "Une réponse 200 peut porter un avis de retrait sans être une erreur."
    reponse: vrai
    explication: "L'avis informe le client, la réponse reste un succès."
    phrase: "Ignorer l'avis parce que la réponse est un succès : un 200 peut porter une annonce de retrait."
  - affirmation: "Un avis non bloquant transforme la réponse en erreur."
    reponse: faux
    explication: "L'avis ne change ni le statut ni le contenu utile de la réponse."
    phrase: "Transformer l'avis en erreur : la réponse reste valide, le client doit seulement être prévenu."
---

## Définition

Un **avis non bloquant** (notice) est une information jointe à une réponse réussie, qui prévient le client sans changer le résultat, par exemple une date de fin de vie. L'en-tête `Sunset`, défini dans la RFC 8594, en est un exemple.

## Analogie

Le panneau « fermeture prévue en mars » sur la porte d'un magasin : il ne ferme rien aujourd'hui, mais il prévient.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: application/json
Sunset: Thu, 31 Dec 2026 23:59:59 GMT
```

## Pièges courants

- Ignorer l'avis parce que la réponse est un succès : un 200 peut porter une annonce de retrait.
- Transformer l'avis en erreur : la réponse reste valide, le client doit seulement être prévenu.

## À retenir

- Un avis informe sans bloquer.
- Sunset annonce la date de retrait d'une ressource.
