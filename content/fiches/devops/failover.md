---
mot: FAILOVER
titre: Failover (bascule de secours)
niveau: 3
voir_aussi: [BASCULE, REPLIQUE, SPOF]
docs:
  - titre: PostgreSQL – High Availability, Failover
    url: https://www.postgresql.org/docs/current/warm-standby-failover.html
defis:
  - affirmation: "Pendant un failover, les deux bases peuvent rester principales."
    reponse: faux
    explication: "C'est le « split brain », à éviter."
    phrase: "Il faut éviter que les deux se croient principales en même temps."
  - affirmation: "Un failover se répète avant d'en avoir besoin."
    reponse: vrai
    explication: "Sinon il échoue le jour J."
    phrase: "Un failover se répète avant d'en avoir besoin."
---

## Définition

Le **failover** est la **bascule automatique** vers un secours quand le principal tombe : la copie de la base devient principale, le trafic part vers l'autre zone.

## Analogie

Le groupe électrogène d'un hôpital qui démarre seul à la coupure de courant.

## En pratique

```bash
# promouvoir la copie PostgreSQL en principale
pg_ctl promote -D /var/lib/postgresql/data
```

## Pièges courants

- Ne jamais l'avoir testé.
- Laisser l'ancien principal revenir sans contrôle : deux principales écrivent.

## À retenir

- Un failover se répète avant d'en avoir besoin.
- Il faut éviter que les deux se croient principales en même temps.
