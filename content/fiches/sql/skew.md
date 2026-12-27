---
mot: SKEW
titre: SKEW
niveau: 3
voir_aussi: ["SHARD", "HOTSPOT", "PARTITION"]
docs:
  - titre: "Wikipédia – Shard (database architecture)"
    url: https://en.wikipedia.org/wiki/Shard_(database_architecture)
defis:
  - affirmation: "Un déséquilibre de données (skew) n'a aucun effet sur la performance."
    reponse: faux
    explication: "Le shard surchargé ralentit toute la base, car c'est lui qui répond à la plupart des requêtes."
    phrase: "Un shard peut porter presque toute la charge."
  - affirmation: "Une valeur de clé très fréquente crée un déséquilibre entre shards."
    reponse: vrai
    explication: "Une répartition sur une colonne peu variée concentre les lignes."
    phrase: "Une valeur très fréquente déséquilibre les shards."
---

## Définition

Le **déséquilibre** (skew) apparaît quand **une valeur concentre la majorité des données**. Le shard qui la porte reçoit presque toute la charge, pendant que les autres restent presque vides.

## Analogie

Une caisse de supermarché où l'un des articles est si demandé que sa file déborde pendant que les autres caisses dorment.

## En pratique

```text
pays    | lignes
France  | 900 000   <- 90 % des données
Belgique |  50 000
Suisse   |  50 000
-- le shard « France » porte presque toute la charge
```

## Pièges courants

- Croire qu'un shard équilibré en nombre de lignes l'est aussi en requêtes.
- Répartir sur une colonne peu variée (comme le pays) : elle crée du déséquilibre.

## À retenir

- Un shard peut porter presque toute la charge.
- Une valeur très fréquente déséquilibre les shards.
- Une valeur dominante déséquilibre la charge.
- Le skew touche la performance.
