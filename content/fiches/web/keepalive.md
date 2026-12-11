---
mot: KEEPALIVE
titre: Connexion persistante
niveau: 3
voir_aussi: [LATENCE, MULTIPLEXAGE, TIMEOUT]
docs:
  - titre: MDN – Keep-Alive
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Keep-Alive
defis:
  - affirmation: "En HTTP/1.1, la connexion se ferme après chaque requête par défaut."
    reponse: faux
    explication: "Elle reste ouverte par défaut."
    phrase: "En HTTP/1.1, la connexion reste ouverte par défaut."
  - affirmation: "Réutiliser une connexion évite de refaire la poignée de main."
    reponse: vrai
    explication: "TCP et TLS."
    phrase: "Réutiliser une connexion évite de refaire les poignées de main TCP et TLS."
---

## Définition

Le **keep-alive** garde la **connexion** TCP ouverte après une réponse, pour les requêtes suivantes. On évite ainsi de refaire la poignée de main TCP et TLS à chaque fois. C'est le comportement par défaut depuis HTTP/1.1.

## Analogie

Rester en ligne au téléphone pour poser plusieurs questions, au lieu de rappeler à chaque fois.

## En pratique

```http
GET /style.css HTTP/1.1
Host: exemple.fr
Connection: keep-alive
```

## Pièges courants

- Créer un client HTTP par requête dans le code, et perdre la connexion à chaque appel.
- Garder des connexions inactives ouvertes indéfiniment côté serveur.

## À retenir

- En HTTP/1.1, la connexion reste ouverte par défaut.
- Réutiliser une connexion évite de refaire les poignées de main TCP et TLS.
