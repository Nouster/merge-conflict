---
mot: DOWNTIME
titre: Indisponibilité (downtime)
niveau: 1
voir_aussi: [CRASH, TIMEOUT]
docs:
  - titre: MDN – 503 Service Unavailable
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/503
defis:
  - affirmation: "Un 503 signale une indisponibilité temporaire, pas une suppression."
    reponse: vrai
    explication: "Le serveur est censé revenir ; Retry-After peut donner un délai."
    phrase: "Croire qu'un 503 signifie une erreur définitive : c'est une indisponibilité temporaire."
  - affirmation: "Le statut 503 ne peut jamais être accompagné d'un délai de reprise."
    reponse: faux
    explication: "Retry-After peut justement l'accompagner pour dire quand réessayer."
    phrase: "Ignorer Retry-After : cet en-tête indique quand réessayer."
---

## Définition

Une **indisponibilité** (downtime) est une période pendant laquelle un service ne répond pas aux requêtes, qu'elle soit prévue pour une maintenance ou subie lors d'une panne. Le serveur signale souvent ce cas par le statut 503.

## Analogie

Un restaurant fermé pour travaux : la salle existe, mais personne ne peut entrer.

## En pratique

```http
HTTP/1.1 503 Service Unavailable
Retry-After: 120
```

## Pièges courants

- Croire qu'un 503 signifie une erreur définitive : c'est une indisponibilité temporaire.
- Ignorer Retry-After : cet en-tête indique quand réessayer.

## À retenir

- Un 503 dit « reviens plus tard ».
- Un temps d'arrêt se mesure en durée pendant laquelle le service est injoignable.
