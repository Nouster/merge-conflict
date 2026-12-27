---
mot: PROXY
titre: "Proxy"
niveau: 1
voir_aussi: [TLS, DOMAIN, LOCAL]
docs:
  - titre: "MDN – Proxy"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Proxy_servers_and_tunneling
defis:
  - affirmation: "Un reverse proxy se place devant des serveurs."
    reponse: vrai
    explication: "Il peut filtrer, cacher ou répartir."
    phrase: "Intermédiaire."
  - affirmation: "Un proxy ne sert qu'à aller plus vite."
    reponse: faux
    explication: "Oublier sa configuration bloque les builds en entreprise."
    phrase: "Un proxy direct sert les clients, un reverse proxy protège les serveurs."
---

## Définition

Un **proxy** relaie des requêtes entre un client et un serveur. Il peut filtrer, cacher ou répartir.

## Analogie

Le standardiste qui transfère les appels.

## En pratique

```bash
HTTPS_PROXY=http://proxy:3128 curl https://example.com
```

## Pièges courants

- Un proxy direct sert les clients, un reverse proxy protège les serveurs.
- Oublier sa configuration bloque les builds en entreprise.

## À retenir

- Intermédiaire.
- Reverse proxy côté serveur.
