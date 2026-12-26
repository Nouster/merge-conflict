---
mot: SHELL
titre: SHELL
niveau: 1
voir_aussi: ["PROMPT", "TERMINAL", "CLIENT"]
docs:
  - titre: "Documentation PostgreSQL – psql"
    url: https://www.postgresql.org/docs/current/app-psql.html
defis:
  - affirmation: "Un shell lit les commandes tapées et les exécute."
    reponse: vrai
    explication: "Bash et PowerShell sont des shells."
    phrase: "Le shell lit les commandes."
  - affirmation: "Une requête SQL se tape directement dans le shell, sans client."
    reponse: faux
    explication: "Il faut un client comme psql, qui envoie la requête au serveur."
    phrase: "Taper du SQL directement dans le shell : il ne le comprend pas."
---

## Définition

Un **shell** est un interpréteur de commandes : il lit la ligne tapée et la fait exécuter. Dans une base, on l’utilise pour lancer un client comme `psql` qui envoie les requêtes au serveur.

## Analogie

Le standardiste d’un hôtel : il reçoit votre demande et la transmet au bon service.

## En pratique

```text
$ psql -U ada boutique
# le shell lance psql, qui ouvre la base « boutique »
```

## Pièges courants

- Taper du SQL directement dans le shell : il ne le comprend pas.
- Les guillemets du shell et ceux de SQL ne se comportent pas pareil.

## À retenir

- Le shell lit les commandes.
- Lancer un client comme psql.
- Le SQL passe par le client.
