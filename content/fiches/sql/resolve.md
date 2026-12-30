---
mot: RESOLVE
titre: RESOLVE
niveau: 3
voir_aussi: [REPLICATION, CONFLICT]
docs:
  - titre: PostgreSQL – ALTER SUBSCRIPTION
    url: https://www.postgresql.org/docs/current/sql-altersubscription.html
defis:
  - affirmation: "Un conflit de réplication bloque l'application des changements tant qu'il n'est pas résolu."
    reponse: vrai
    explication: "L'abonné ne peut pas appliquer la modification suivante sans décision."
    phrase: "Ignorer une transaction avec SKIP perd ses changements sur l'abonné."
  - affirmation: "Un conflit de réplication se résout automatiquement en PostgreSQL."
    reponse: faux
    explication: "PostgreSQL ne résout pas seul le conflit : l'application de la réplication s'arrête."
    phrase: "PostgreSQL ne résout pas seul : il faut corriger ou ignorer la transaction."
---

## Définition

**Résoudre** un conflit de réplication logique, c'est décider quoi faire d'une modification qui ne peut pas s'appliquer sur l'abonné (par exemple une ligne déjà modifiée localement) : la corriger à la main ou l'ignorer.

## Analogie

Deux personnes qui éditent le même paragraphe d'un document partagé : quelqu'un doit décider quelle version garder.

## En pratique

```text
-- PostgreSQL 15 et plus : ignorer la transaction en conflit
ALTER SUBSCRIPTION s SKIP (lsn = '0/1A2B3C');
```

## Pièges courants

- Ignorer une transaction avec SKIP perd ses changements sur l'abonné.
- PostgreSQL ne résout pas seul : il faut corriger ou ignorer la transaction.

## À retenir

- Un conflit bloque l'application des changements suivants.
- Corriger la donnée est souvent préférable à ignorer la transaction.
- `ALTER SUBSCRIPTION … SKIP` ignore une transaction précise.
