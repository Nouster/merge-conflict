---
mot: SHEDDING
titre: "Délestage de charge"
niveau: 3
voir_aussi: [DDOS, BUFFER]
docs:
  - titre: "MDN – Statut 503"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/503
defis:
  - affirmation: "Refuser vite une requête avec un 503 peut protéger les autres utilisateurs."
    reponse: vrai
    explication: "Un refus rapide libère les ressources pour les requêtes restantes."
    phrase: "Croire que refuser vite est une défaite : une réponse 503 rapide protège les autres utilisateurs."
  - affirmation: "Le délestage ralentit toutes les requêtes sans en refuser aucune."
    reponse: faux
    explication: "Son principe est justement de refuser une partie des requêtes."
    phrase: "Oublier d'envoyer Retry-After, qui indique au client quand réessayer."
---

## Définition

Le **délestage** (load shedding) consiste à refuser volontairement une partie des requêtes quand le serveur est saturé, pour bien servir les autres au lieu de tout ralentir.

## Analogie

Un restaurant complet qui refuse les nouveaux clients à l'entrée plutôt que de laisser la salle devenir chaotique.

## En pratique

```http
HTTP/1.1 503 Service Unavailable
Retry-After: 30
```

## Pièges courants

- Croire que refuser vite est une défaite : une réponse 503 rapide protège les autres utilisateurs.
- Oublier d'envoyer Retry-After, qui indique au client quand réessayer.

## À retenir

- Le délestage refuse une partie des requêtes pour protéger le service.
- Un 503 avec Retry-After invite le client à patienter.
