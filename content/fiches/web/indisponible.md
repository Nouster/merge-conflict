---
mot: INDISPONIBLE
titre: 503 Service Unavailable
niveau: 1
voir_aussi: [STATUT, INTERNE, CENTAINE]
docs:
  - titre: MDN – 503 Service Unavailable
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/503
defis:
  - affirmation: "Un 503 veut dire que l'adresse n'existe pas."
    reponse: faux
    explication: "Le service est momentanément indisponible."
    phrase: "Un 503 est temporaire : le service est momentanément indisponible."
  - affirmation: "`Retry-After` dit quand réessayer après un 503."
    reponse: vrai
    explication: "En secondes ou à une date."
    phrase: "`Retry-After` dit quand réessayer après un 503."
---

## Définition

Le code **503 Service Unavailable** dit que le serveur ne peut **pas répondre pour l'instant** : maintenance, surcharge, aucun serveur disponible derrière le répartiteur. C'est **temporaire**.

## Analogie

Le panneau « fermé pour inventaire, réouverture à 14 h ».

## En pratique

```http
GET /livres HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 503 Service Unavailable
Retry-After: 120
```

## Pièges courants

- Réessayer en boucle tout de suite : on aggrave la surcharge.
- Laisser un 503 sans aucune page ni message pour le visiteur.

## À retenir

- Un 503 est temporaire : le service est momentanément indisponible.
- `Retry-After` dit quand réessayer après un 503.
