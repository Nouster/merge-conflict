---
mot: SYNC
titre: SYNC
niveau: 2
voir_aussi: [WAL]
docs:
  - titre: Documentation PostgreSQL – serveurs de secours et réplication
    url: https://www.postgresql.org/docs/current/warm-standby.html
defis:
  - affirmation: "« En réplication synchrone, le serveur confirme avant que la copie ait reçu l'écriture. »"
    reponse: faux
    explication: "Il attend la réponse de la copie avant de confirmer."
    phrase: "le serveur principal ne confirme une écriture qu'après que la copie (la réplique) l'a reçue"
  - affirmation: "« La réplication asynchrone est plus rapide mais peut perdre des validations récentes en cas de panne. »"
    reponse: vrai
    explication: "La confirmation n'attend pas la copie, donc une panne peut laisser des écritures non copiées."
    phrase: "La réplication asynchrone est plus rapide, mais peut perdre des validations récentes en cas de panne."
---

## Définition

Dans une **réplication synchrone** (`SYNC`), le serveur principal ne confirme une écriture qu'après que la copie (la réplique) l'a reçue. On ne perd rien en cas de panne, au prix d'une attente.

## Analogie

Un envoi en recommandé avec accusé de réception : on n'est sûr de la livraison qu'après la signature.

## En pratique

```text
# postgresql.conf du serveur principal
synchronous_standby_names = 'replica1'
synchronous_commit = on
```

## Pièges courants

- La réplication synchrone ralentit chaque validation : il faut attendre la copie.
- Si la réplique tombe, les écritures peuvent attendre : la base paraît bloquée.

## À retenir

- La réplication asynchrone est plus rapide, mais peut perdre des validations récentes en cas de panne.
- Synchrone : plus sûr, plus lent ; asynchrone : plus rapide, moins sûr.
- Le réglage dépend du SGBD ; ici, celui de PostgreSQL.
