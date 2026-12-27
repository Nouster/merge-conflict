---
mot: BRIN
titre: BRIN
niveau: 3
voir_aussi: ["BTREE", "HASH", "INDEX"]
docs:
  - titre: "Documentation PostgreSQL – Index BRIN"
    url: https://www.postgresql.org/docs/current/brin.html
defis:
  - affirmation: "Un index BRIN est efficace même si les valeurs sont mélangées au hasard dans la table."
    reponse: faux
    explication: "BRIN ne garde qu'un résumé par bloc : il ne sert que si les valeurs suivent l'ordre physique."
    phrase: "Il ne sert que si les valeurs suivent l'ordre physique des lignes."
  - affirmation: "Un index BRIN est très petit, adapté aux grandes tables de journaux triées par date."
    reponse: vrai
    explication: "Il garde un résumé par bloc de lignes, donc il pèse très peu."
    phrase: "Il garde un résumé par bloc de lignes."
---

## Définition

**`BRIN`** (Block Range INdex) est un index PostgreSQL qui garde un **résumé par bloc de lignes** (par exemple le minimum et le maximum). Il pèse très peu, à condition que les valeurs suivent l'ordre d'insertion.

## Analogie

Un classeur où chaque tiroir porte une étiquette « de A à C » : on sait où chercher sans tout ouvrir.

## En pratique

```text
CREATE INDEX idx_log_ts ON log USING BRIN (ts);  -- PostgreSQL
-- Une table de logs insérés par date : le filtre WHERE ts > '2026-01-01'
-- ne lit que les blocs dont le résumé correspond.
```

## Pièges courants

- Croire qu'un BRIN accélère toutes les recherches : sur des valeurs mélangées il ne sert presque à rien.
- Chercher un `BRIN` dans MySQL ou SQLite : ces moteurs n'ont pas ce type d'index.

## À retenir

- Il ne sert que si les valeurs suivent l'ordre physique des lignes.
- Il garde un résumé par bloc de lignes.
- Index BRIN : petit, par blocs, pour les données triées.
- Il dépend de l'ordre physique des lignes.
