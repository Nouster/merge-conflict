---
mot: COMPOSEE
titre: Clé composée
niveau: 2
voir_aussi: [PRIMAIRE, LIAISON, INDEX]
docs:
  - titre: Documentation SQLite – CREATE TABLE (PRIMARY KEY)
    url: https://www.sqlite.org/lang_createtable.html#the_primary_key
defis:
  - affirmation: "Dans une clé composée, chaque colonne doit être unique seule."
    reponse: faux
    explication: "Seule la combinaison doit l'être."
    phrase: "Dans une clé composée, seule la combinaison est unique."
  - affirmation: "L'index d'une clé `(a, b)` sert pour `a` seule, pas pour `b` seule."
    reponse: vrai
    explication: "L'ordre des colonnes compte."
    phrase: "L'index d'une clé `(a, b)` sert pour `a` seule, pas pour `b` seule."
---

## Définition

Une **clé composée** est faite de **plusieurs colonnes** : `PRIMARY KEY (eleve_id, cours_id)`. Chaque valeur peut se répéter ; c'est le **couple** qui est unique.

## Analogie

Une place de cinéma : la rangée seule ou le numéro seul ne suffit pas, il faut les deux.

## En pratique

```sql
CREATE TABLE inscription (
  eleve_id INTEGER,
  cours_id INTEGER,
  PRIMARY KEY (eleve_id, cours_id)
);
INSERT INTO inscription VALUES (1, 10), (1, 11), (2, 10);   -- couples tous différents
```

## Pièges courants

- Mettre les colonnes dans un ordre qui ne sert à aucune recherche.
- Croire que chaque colonne doit être unique seule.

## À retenir

- Dans une clé composée, seule la combinaison est unique.
- L'index d'une clé `(a, b)` sert pour `a` seule, pas pour `b` seule.
