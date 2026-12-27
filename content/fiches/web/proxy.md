---
mot: PROXY
titre: Proxy
niveau: 1
voir_aussi: [CACHE, CLIENT, SERVER]
docs:
  - titre: MDN – Proxys et tunnels HTTP
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling
defis:
  - affirmation: "Le serveur voit souvent l'adresse du proxy plutôt que celle du client."
    reponse: vrai
    explication: "Le proxy relaie la requête, donc sa propre adresse apparaît en premier."
    phrase: "Croire qu'un proxy rend la connexion invisible : le serveur voit l'adresse du proxy, pas toujours celle du client."
  - affirmation: "Un proxy et un VPN font exactement la même chose."
    reponse: faux
    explication: "Un proxy relaie une application ou un protocole ; un VPN chiffre tout le trafic de la machine."
    phrase: "Confondre proxy et VPN : un proxy relaie une application ou un protocole, un VPN chiffre tout le trafic de la machine."
---

## Définition

Un **proxy** est un intermédiaire qui reçoit les requêtes du client et les transmet au serveur à sa place. Il peut filtrer, mettre en **cache** ou masquer l'adresse du client.

## Analogie

Un secrétaire qui transmet le courrier d'un dirigeant, et peut le trier au passage.

## En pratique

```http
GET http://exemple.fr/ HTTP/1.1
Host: exemple.fr
```

## Pièges courants

- Croire qu'un proxy rend la connexion invisible : le serveur voit l'adresse du proxy, pas toujours celle du client.
- Confondre proxy et VPN : un proxy relaie une application ou un protocole, un VPN chiffre tout le trafic de la machine.

## À retenir

- Un proxy est un intermédiaire qui relaie les requêtes.
- Il peut filtrer et mettre en cache.
