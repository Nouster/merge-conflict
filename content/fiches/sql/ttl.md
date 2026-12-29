---
mot: TTL
titre: TTL
niveau: 1
voir_aussi: []
docs:
- titre: redis.io
  url: https://redis.io/docs/latest/commands/ttl/
defis:
- affirmation: Durée de vie.
  reponse: vrai
  explication: Le TTL est la durée de vie d'une donnée, après laquelle elle est supprimée..
  phrase: Durée de vie.
- affirmation: 'Bonne idée : réécrire la clé sans durée.'
  reponse: faux
  explication: Redis retire l'expiration.
  phrase: 'Réécrire la clé sans durée : Redis retire l''expiration.'
---

## Définition

Le **TTL** est la durée de vie d'une donnée, après laquelle elle est supprimée.

## Analogie

La date de péremption d'un yaourt.

## En pratique

```text
SET session:42 "ana" EX 3600  # expire dans une heure
```

## Pièges courants

- Réécrire la clé sans durée : Redis retire l'expiration.
- Compter sur une suppression à la seconde près : le ménage peut être différé.

## À retenir

- Durée de vie.
- Suppression automatique.
