---
mot: PROXY
titre: PROXY
niveau: 3
voir_aussi: [POOL, ROUTER, PORT]
docs:
  - titre: PgBouncer – Documentation
    url: https://www.pgbouncer.org/
defis:
  - affirmation: "PgBouncer est un proxy qui regroupe les connexions vers PostgreSQL."
    reponse: vrai
    explication: "Il réutilise un petit nombre de connexions réelles pour beaucoup de clients."
    phrase: "Le proxy ne remplace pas le serveur : il relaie les connexions."
  - affirmation: "Un proxy de base de données exécute les requêtes à la place du serveur."
    reponse: faux
    explication: "Le proxy relaie les connexions ; c'est toujours le serveur qui exécute."
    phrase: "Le proxy ne remplace pas le serveur : il relaie les connexions."
---

## Définition

Un **proxy** de base de données se place entre l'application et le serveur. Il relaie les connexions, les regroupe et les réutilise (comme PgBouncer), ou répartit les requêtes entre plusieurs serveurs.

## Analogie

Un standard téléphonique : les appels passent par lui, il les route vers le bon poste, sans répondre à la place de la personne.

## En pratique

```text
app -> pgbouncer -> postgres
-- l'application se connecte à pgbouncer, pas directement à postgres
```

## Pièges courants

- Le proxy ne remplace pas le serveur : il relaie les connexions, il ne rend pas les requêtes plus rapides.
- Certaines fonctionnalités de session (variables, transactions préparées) ne passent pas toujours à travers un proxy en mode transaction.

## À retenir

- Le proxy relaie les connexions, il ne remplace pas le serveur.
- PgBouncer regroupe les connexions vers PostgreSQL.
- L'application vise le proxy, qui vise le serveur.
- Le proxy ne remplace pas le serveur : il relaie les connexions.
