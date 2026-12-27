---
mot: TIMEOUT
titre: TIMEOUT
niveau: 3
voir_aussi: [LOCK, WAIT]
docs:
  - titre: PostgreSQL – Configuration client (statement_timeout)
    url: https://www.postgresql.org/docs/current/runtime-config-client.html
defis:
  - affirmation: "`statement_timeout` annule une requête qui dure trop longtemps dans PostgreSQL."
    reponse: vrai
    explication: "La requête est interrompue à l'expiration du délai."
    phrase: "Après un timeout, il faut faire ROLLBACK."
  - affirmation: "`statement_timeout` valide la transaction à l'expiration du délai."
    reponse: faux
    explication: "La requête est annulée ; la transaction reste à annuler."
    phrase: "Après un timeout, il faut faire ROLLBACK."
---

## Définition

Un **timeout** annule une requête ou une attente qui dépasse une durée donnée, pour qu'elle ne bloque pas les autres. Dans PostgreSQL, `statement_timeout` s'applique à chaque requête.

## Analogie

Le chronomètre d'une cuisine : si le plat n'est pas sorti à temps, on arrête la préparation pour ne pas bloquer le passe.

## En pratique

```text
-- PostgreSQL : une requête qui dépasse 5 secondes est annulée
SET statement_timeout = '5s';
```

## Pièges courants

- Après un timeout, il faut faire ROLLBACK : la transaction est en erreur.
- Un timeout trop court annule aussi les requêtes légitimes lentes ; le régler par type de charge.

## À retenir

- `statement_timeout` annule une requête trop longue.
- Après un timeout, il faut faire ROLLBACK.
- Un timeout protège les autres sessions des requêtes bloquées.
