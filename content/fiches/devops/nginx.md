---
mot: NGINX
titre: "Nginx"
niveau: 2
voir_aussi: [TLS, DEV, HOST]
docs:
  - titre: "nginx.org – Nginx"
    url: https://nginx.org/en/docs/
defis:
  - affirmation: "Nginx peut relayer des requêtes vers une application."
    reponse: vrai
    explication: "**Nginx** sert des fichiers et relaie des requêtes vers d'autres serveurs."
    phrase: "Serveur et reverse proxy."
  - affirmation: "Nginx exécute le code Java de l'application."
    reponse: faux
    explication: "Oublier les en-têtes transmis cache l'adresse du client."
    phrase: "Nginx n'exécute pas votre application : il la relaie."
---

## Définition

**Nginx** sert des fichiers et relaie des requêtes vers d'autres serveurs.

## Analogie

L'accueil qui oriente les visiteurs.

## En pratique

```text
location / { proxy_pass http://app:8080; }
```

## Pièges courants

- Nginx n'exécute pas votre application : il la relaie.
- Oublier les en-têtes transmis cache l'adresse du client.

## À retenir

- Serveur et reverse proxy.
- Configuré par blocs.
