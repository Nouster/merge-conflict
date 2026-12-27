---
mot: PROXY
titre: Proxy
niveau: 2
voir_aussi: [SMUGGLING, MITM, WAF]
docs:
  - titre: MDN – Proxy servers and tunneling
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling
defis:
  - affirmation: "Un proxy rend toujours les échanges anonymes et sûrs."
    reponse: faux
    explication: "Il voit le trafic et peut le journaliser."
    phrase: "Utiliser un proxy, c'est lui faire confiance."
  - affirmation: "Un reverse proxy est placé devant des serveurs."
    reponse: vrai
    explication: "Il reçoit les requêtes à leur place."
    phrase: "Le reverse proxy représente les serveurs."
---

## Définition

Un **proxy** est un **intermédiaire** qui relaie des requêtes. Côté client, il filtre ou masque ; côté serveur (reverse proxy), il répartit la charge, termine TLS et protège.

## Analogie

L'accueil d'une entreprise : on lui parle, il transmet à la bonne personne.

## En pratique

```bash
# Faire passer une requête par un proxy local d'analyse
curl -x http://127.0.0.1:8080 http://example.com/
```

## Pièges courants

- Faire confiance à `X-Forwarded-For` venant de n'importe qui.

## À retenir

- Utiliser un proxy, c'est lui faire confiance.
- Le reverse proxy représente les serveurs.
- Proxy : devant les clients ; reverse proxy : devant les serveurs.
- Il voit ce qu'il relaie.
