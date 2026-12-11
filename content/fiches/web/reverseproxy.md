---
mot: REVERSEPROXY
titre: Reverse proxy
niveau: 3
voir_aussi: [GATEWAY, CDN, CACHE]
docs:
  - titre: MDN – Serveur proxy (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/Proxy_server
  - titre: nginx – Reverse proxy
    url: https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/
defis:
  - affirmation: "Derrière un reverse proxy, l'application voit directement l'adresse IP du client."
    reponse: faux
    explication: "Elle voit celle du proxy ; l'adresse du client est dans X-Forwarded-For."
    phrase: "Lire l'adresse IP du client directement dans l'application : on obtient celle du proxy ; il faut `X-Forwarded-For`, en ne faisant confiance qu'à son propre proxy."
  - affirmation: "Un reverse proxy agit pour le compte des serveurs, pas des clients."
    reponse: vrai
    explication: "Un proxy classique, lui, agit pour les clients."
    phrase: "Devant les serveurs, pour le compte des serveurs."
---

## Définition

Un **reverse proxy** est un serveur placé **devant** une ou plusieurs applications : il reçoit les requêtes des clients et les **transmet** au bon serveur interne. Il gère souvent HTTPS, la compression, le cache et la répartition de charge ; nginx et HAProxy en sont des exemples courants. Ci-dessous, la requête telle que l'application la reçoit.

## Analogie

La réception d'un hôtel : les visiteurs parlent à l'accueil, qui transmet aux chambres sans donner leur numéro direct.

## En pratique

```http
GET /api/livres HTTP/1.1
Host: app:8080
X-Forwarded-For: 198.51.100.23
X-Forwarded-Proto: https
```

## Pièges courants

- Lire l'adresse IP du client directement dans l'application : on obtient celle du proxy ; il faut `X-Forwarded-For`, en ne faisant confiance qu'à son propre proxy.
- Le confondre avec un proxy classique (forward proxy), qui agit pour le compte des clients.

## À retenir

- Devant les serveurs, pour le compte des serveurs.
- HTTPS, compression, cache, répartition de charge.
- Les en-têtes `X-Forwarded-*` gardent l'origine de la requête.
