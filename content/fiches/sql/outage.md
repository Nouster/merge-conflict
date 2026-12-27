---
mot: OUTAGE
titre: OUTAGE (panne)
niveau: 3
voir_aussi: [RPO, PITR, RECOVERY]
docs:
  - titre: Documentation PostgreSQL – Haute disponibilité
    url: https://www.postgresql.org/docs/current/high-availability.html
defis:
  - affirmation: "Une panne de base de données se résume toujours à un redémarrage."
    reponse: faux
    explication: "Après une panne, il faut aussi vérifier l'intégrité des données."
    phrase: "Redémarrer le serveur ne suffit pas : vérifier l'intégrité des données après la panne."
  - affirmation: "Sans réplica ni sauvegarde testée, une panne peut devenir une perte de données."
    reponse: vrai
    explication: "Sans copie fiable, les données touchées par la panne ne se retrouvent pas."
    phrase: "Sans réplica ni sauvegarde testée, une panne peut devenir une perte de données."
---

## Définition

Une **panne** (outage) est l'arrêt d'un service qui devrait répondre. En base, c'est souvent la perte du serveur principal : on mesure la durée d'arrêt (RTO) et la quantité de données perdues (RPO).

## Analogie

Un magasin fermé pendant une coupure : le temps de réouverture correspond au RTO, les ventes perdues au RPO.

## En pratique

```text
# Journal d'incident
02:14  le serveur principal ne répond plus
02:15  bascule vers le réplica
02:31  service rétabli (durée : 17 min)
```

## Pièges courants

- Redémarrer le serveur ne suffit pas : vérifier l'intégrité des données après la panne.
- Sans réplica ni sauvegarde testée, une panne peut devenir une perte de données.

## À retenir

- RTO : durée maximale d'arrêt acceptée.
- RPO : perte de données maximale acceptée.
- Une panne se prépare avant : réplica et sauvegardes testées.
