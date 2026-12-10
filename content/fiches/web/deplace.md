---
mot: DEPLACE
titre: 301 Moved Permanently
niveau: 1
voir_aussi: [REDIRECTION, STATUT, URL]
docs:
  - titre: MDN – 301 Moved Permanently
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/301
defis:
  - affirmation: "301 et 302 veulent dire la même chose."
    reponse: faux
    explication: "301 est définitif, 302 provisoire."
    phrase: "301 est définitif, 302 provisoire."
  - affirmation: "Le navigateur suit un 301 tout seul."
    reponse: vrai
    explication: "Il lit l'adresse dans `Location`."
    phrase: "Le navigateur suit un 301 tout seul."
---

## Définition

Le code **301 Moved Permanently** dit que la ressource a **déménagé pour de bon** ; sa nouvelle adresse est dans `Location`. Le navigateur suit tout seul, et les moteurs de recherche mettent leur index à jour.

## Analogie

Le panneau « nous avons déménagé » collé sur l'ancienne vitrine.

## En pratique

```http
GET /ancien-catalogue HTTP/1.1
Host: exemple.fr

HTTP/1.1 301 Moved Permanently
Location: https://exemple.fr/livres
```

## Pièges courants

- Utiliser 301 pour un changement provisoire : les navigateurs le gardent en mémoire.
- Créer une chaîne de redirections qui ralentit chaque visite.

## À retenir

- Le navigateur suit un 301 tout seul.
- 301 est définitif, 302 provisoire.
