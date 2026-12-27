---
mot: BEFORE
titre: BEFORE
niveau: 3
voir_aussi: ["TRIGGER", "AFTER", "INSERT"]
docs:
  - titre: "Documentation PostgreSQL – CREATE TRIGGER"
    url: https://www.postgresql.org/docs/current/sql-createtrigger.html
defis:
  - affirmation: "Un trigger `BEFORE` s'exécute après l'écriture de la ligne."
    reponse: faux
    explication: "Un trigger `BEFORE` s'exécute avant l'écriture."
    phrase: "Il s'exécute avant l'écriture de la ligne."
  - affirmation: "Un trigger `BEFORE ROW` peut modifier la ligne avant qu'elle soit écrite."
    reponse: vrai
    explication: "C'est ce qui le distingue d'un trigger `AFTER`."
    phrase: "Il peut modifier la ligne avant qu'elle soit écrite."
---

## Définition

**`BEFORE`** indique qu'un déclencheur (trigger) s'exécute **avant** l'opération `INSERT`, `UPDATE` ou `DELETE` sur la table. Il sert à vérifier ou corriger les données avant leur écriture.

## Analogie

Un contrôleur qui vérifie le billet avant de laisser passer, et non après.

## En pratique

```text
CREATE TRIGGER date_maj BEFORE UPDATE ON client
FOR EACH ROW
EXECUTE FUNCTION maj_date();  -- PostgreSQL 11 et plus ; maj_date modifie NEW.maj_le
```

## Pièges courants

- Croire qu'un trigger `BEFORE` peut seulement lire : il peut modifier la ligne qui va être écrite.
- Oublier que, dans PostgreSQL, renvoyer `NULL` depuis un trigger `BEFORE ROW` annule la ligne concernée.

## À retenir

- Il s'exécute avant l'écriture de la ligne.
- Il peut modifier la ligne avant qu'elle soit écrite.
- `BEFORE` s'exécute avant l'écriture.
- Il peut corriger la ligne avant qu'elle soit écrite.
