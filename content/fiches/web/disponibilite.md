---
mot: DISPONIBILITE
titre: Disponibilité
niveau: 3
voir_aussi: [TIMEOUT, GATEWAY, LATENCE, CDN]
docs:
  - titre: Google SRE Book – Embracing Risk
    url: https://sre.google/sre-book/embracing-risk/
defis:
  - affirmation: "Une API qui renvoie des erreurs 500 est quand même disponible."
    reponse: faux
    explication: "Elle est en ligne, mais ne répond pas correctement."
    phrase: "Mesurer seulement « le serveur répond » : une API qui renvoie des 500 est en ligne, mais pas disponible."
  - affirmation: "Dépendre de plusieurs services fait baisser la disponibilité totale."
    reponse: vrai
    explication: "Les disponibilités se multiplient."
    phrase: "Promettre 99,99 % en dépendant de trois services à 99,9 % : les disponibilités se multiplient (environ 99,7 %)."
---

## Définition

La **disponibilité** est la part du temps où un service **répond correctement**, souvent exprimée en « neuf » : 99,9 % autorise près de 9 heures d'arrêt par an, 99,99 % moins d'une heure. On l'améliore par la **redondance** (plusieurs serveurs), des déploiements sans coupure et des délais d'attente qui évitent les pannes en cascade.

## Analogie

Les pharmacies de garde : ce qui compte, c'est qu'il y en ait toujours une ouverte, pas que la même reste ouverte jour et nuit.

## En pratique

```http
GET /sante HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{"statut": "UP", "base": "UP", "cache": "UP"}
```

## Pièges courants

- Promettre 99,99 % en dépendant de trois services à 99,9 % : les disponibilités se multiplient (environ 99,7 %).
- Mesurer seulement « le serveur répond » : une API qui renvoie des 500 est en ligne, mais pas disponible.

## À retenir

- La part du temps où le service répond correctement.
- Chaque « neuf » de plus coûte beaucoup plus cher.
- La redondance évite le point unique de panne.
