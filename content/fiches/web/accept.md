---
mot: ACCEPT
titre: En-tête Accept
niveau: 3
voir_aussi: [MIME, GZIP, CORS]
docs:
  - titre: MDN – Accept
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Accept
  - titre: MDN – Négociation de contenu
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Content_negotiation
defis:
  - affirmation: "Accept indique le format du corps que le client envoie."
    reponse: faux
    explication: "C'est Content-Type ; Accept dit ce que le client veut recevoir."
    phrase: "Confondre `Accept` (ce que je veux recevoir) et `Content-Type` (ce que j'envoie)."
  - affirmation: "Le paramètre q= donne l'ordre de préférence des formats."
    reponse: vrai
    explication: "De 0 à 1, 1 par défaut."
    phrase: "`q=` donne l'ordre de préférence."
---

## Définition

L'en-tête **Accept** permet au client de dire quels **formats** il veut recevoir, par ordre de préférence : `application/json`, `text/html`… Le serveur choisit le meilleur format qu'il sait produire : c'est la **négociation de contenu**. S'il n'en a aucun, il peut répondre **406 Not Acceptable**.

## Analogie

Commander « un café, sinon un thé » : on t'apporte ce qu'il y a de mieux dans ta liste.

## En pratique

```http
GET /livres/42 HTTP/1.1
Host: api.exemple.fr
Accept: application/json, application/xml;q=0.5

HTTP/1.1 200 OK
Content-Type: application/json
Vary: Accept

{"id": 42, "titre": "Les Misérables"}
```

## Pièges courants

- Confondre `Accept` (ce que je veux recevoir) et `Content-Type` (ce que j'envoie).
- Oublier `Vary: Accept` côté serveur : un cache peut renvoyer du XML à qui voulait du JSON.

## À retenir

- Envoyé par le client : les formats qu'il accepte.
- `q=` donne l'ordre de préférence.
- 406 si aucun format ne convient.
