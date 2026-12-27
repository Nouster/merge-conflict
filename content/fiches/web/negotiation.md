---
mot: NEGOTIATION
titre: "Négociation de contenu"
niveau: 2
voir_aussi: [VARY, ACCEPT]
docs:
  - titre: "MDN – Négociation de contenu"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Content_negotiation
defis:
  - affirmation: "`Vary` indique au cache les en-têtes qui ont décidé de la réponse."
    reponse: vrai
    explication: "Sans Vary, un cache peut resservir la mauvaise version."
    phrase: "`Vary` indique au cache les en-têtes qui ont décidé de la réponse."
  - affirmation: "Le client choisit seul la version servie, le serveur n'intervient jamais."
    reponse: faux
    explication: "Le serveur choisit ; le q n'est qu'une préférence du client."
    phrase: "Confondre `q` avec une qualité du contenu : c'est seulement l'ordre de préférence du client, de 0 à 1."
---

## Définition

La **négociation de contenu** permet au serveur de choisir la version d'une ressource (langue, format, encodage) selon les préférences envoyées par le client, comme `Accept-Language`.

## Analogie

Au restaurant, le serveur demande « viande ou poisson ? » avant d'apporter le plat.

## En pratique

```http
GET /aide HTTP/1.1
Host: exemple.fr
Accept: text/html
Accept-Language: fr-FR, en;q=0.8
```

## Pièges courants

- Oublier `Vary` quand la réponse change selon un en-tête : un cache peut resservir la mauvaise langue.
- Confondre `q` avec une qualité du contenu : c'est seulement l'ordre de préférence du client, de 0 à 1.

## À retenir

- Le client annonce ses goûts (`Accept`, `Accept-Language`), le serveur choisit.
- `Vary` indique au cache les en-têtes qui ont décidé de la réponse.
