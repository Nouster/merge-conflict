---
mot: OPTIONS
titre: "Méthode OPTIONS"
niveau: 2
voir_aussi: [SAFE, ROUTING]
docs:
  - titre: "MDN – Méthode OPTIONS"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/OPTIONS
defis:
  - affirmation: "Sans réponse OPTIONS valide, le navigateur peut bloquer une requête inter-origine."
    reponse: vrai
    explication: "Le préflight CORS vérifie d'abord que le serveur accepte la requête."
    phrase: "Oublier le préflight : le navigateur bloque une requête inter-origine sans réponse OPTIONS valide."
  - affirmation: "OPTIONS modifie les données de la ressource sur le serveur."
    reponse: faux
    explication: "OPTIONS ne fait que décrire ce qui est permis."
    phrase: "Croire que OPTIONS modifie la ressource : elle ne fait que décrire ce qui est permis."
---

## Définition

La méthode **OPTIONS** demande au serveur quelles méthodes sont acceptées pour une ressource ; la réponse porte souvent l'en-tête Allow. C'est aussi la requête de préflight que le navigateur envoie avant certaines requêtes inter-origines.

## Analogie

Lire la notice affichée à l'entrée d'un guichet avant de faire une demande.

## En pratique

```http
OPTIONS /articles/7 HTTP/1.1
Host: api.exemple.fr
Origin: https://app.exemple.fr
Access-Control-Request-Method: PUT
```

## Pièges courants

- Croire que OPTIONS modifie la ressource : elle ne fait que décrire ce qui est permis.
- Oublier le préflight : le navigateur bloque une requête inter-origine sans réponse OPTIONS valide.

## À retenir

- OPTIONS décrit ce qui est permis, sans agir.
- Le préflight CORS utilise la méthode OPTIONS.
