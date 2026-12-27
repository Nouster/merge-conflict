---
mot: HOTSPOT
titre: HOTSPOT
niveau: 3
voir_aussi: ["SKEW", "BOTTLENECK", "INDEX"]
docs:
  - titre: "Documentation PostgreSQL – Types d'index"
    url: https://www.postgresql.org/docs/current/indexes-types.html
defis:
  - affirmation: "Une clé qui augmente sans cesse répartit parfaitement les insertions."
    reponse: faux
    explication: "Toutes les nouvelles lignes arrivent à la fin de l'index, donc sur la même page."
    phrase: "Toutes les nouvelles lignes arrivent sur la même page."
  - affirmation: "Une seule zone qui reçoit toutes les écritures devient un goulot d'étranglement."
    reponse: vrai
    explication: "On parle de point chaud (hotspot) : la page ou la ligne devient le lieu de contention."
    phrase: "Une seule zone reçoit toutes les écritures."
---

## Définition

Un **point chaud** (hotspot) est une **zone unique qui reçoit presque toutes les écritures** : une page d'index, une ligne de compteur, une partition. Elle devient le goulot d'étranglement.

## Analogie

Une seule caisse ouverte dans un supermarché : toute la file se forme devant elle.

## En pratique

```text
-- Clé croissante (SERIAL, date) : tous les INSERT tombent à la fin de l'index
-- Une page d'index reçoit toutes les écritures : c'est le point chaud
-- Parade : clé répartie (UUID, clé composée) ou partitionnement
```

## Pièges courants

- Croire qu'ajouter du matériel suffit : une seule page chaude reste un goulot.
- Utiliser une clé séquentielle sans y penser sur une table très écrite.

## À retenir

- Toutes les nouvelles lignes arrivent sur la même page.
- Une seule zone reçoit toutes les écritures.
- Une zone unique concentre les écritures.
- La répartition des clés aide.
