---
mot: SERVER
titre: Serveur
niveau: 1
voir_aussi: [HOTE, INSTANCE, DNS]
docs:
  - titre: Documentation de nginx – Directive server
    url: https://nginx.org/en/docs/http/ngx_http_core_module.html#server
defis:
  - affirmation: "Un serveur est forcément une machine physique dédiée."
    reponse: faux
    explication: "Ce peut être une machine virtuelle ou un programme."
    phrase: "Croire qu'un serveur est toujours une grosse machine physique."
  - affirmation: "Une même machine peut héberger plusieurs services."
    reponse: vrai
    explication: "Chacun écoute en général sur son port."
    phrase: "Un serveur fournit un service à des clients."
---

## Définition

Un **serveur** (*server*) est une machine, ou un programme, qui **fournit un service** à des **clients** : pages web, base de données, fichiers.

## Analogie

Au restaurant, le serveur attend les demandes et apporte ce qu'on a commandé.

## En pratique

```text
server {            # un site servi par nginx
    listen 80;
    server_name exemple.fr;
}
```

## Pièges courants

- Croire qu'un serveur est toujours une grosse machine physique.
- Confondre la machine et le programme qui tourne dessus.

## À retenir

- Un serveur fournit un service à des clients.
- En IaC, on le décrit au lieu de le régler à la main.
