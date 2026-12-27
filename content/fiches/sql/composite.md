---
mot: COMPOSITE
titre: COMPOSITE
niveau: 2
voir_aussi: [PRIMARY, INDEX, UNIQUE]
docs:
  - titre: Documentation PostgreSQL – Index multicolonnes
    url: https://www.postgresql.org/docs/current/indexes-multicolumn.html
defis:
  - affirmation: "Une clé composite n'a qu'une seule colonne."
    reponse: faux
    explication: "Elle en a au moins deux, et elle regarde les colonnes ensemble."
    phrase: "Une clé composite compte au moins deux colonnes."
  - affirmation: "Une clé composite peut garantir qu'un couple de valeurs est unique."
    reponse: vrai
    explication: "La clé regarde les colonnes ensemble."
    phrase: "La combinaison des colonnes doit être unique."
---

## Définition

Une **clé composite** est une clé primaire ou un index qui porte sur plusieurs colonnes. Ce qui doit être unique, c'est la **combinaison** des colonnes, pas chacune prise seule.

## Analogie

Une place de cinéma se repère par la salle et le rang : le numéro de rang seul ne suffit pas, la salle seule non plus. Il faut les deux pour identifier la place.

## En pratique

```sql
CREATE TABLE inscription (
  etudiant_id INTEGER,
  cours_id INTEGER,
  note INTEGER,
  PRIMARY KEY (etudiant_id, cours_id)  -- clé composite
);
INSERT INTO inscription VALUES (1, 1, 15);
INSERT INTO inscription VALUES (1, 2, 12);  -- même étudiant, autre cours : accepté
INSERT INTO inscription VALUES (2, 1, 9);   -- autre étudiant, même cours : accepté
```

## Pièges courants

- Croire que chaque colonne doit être unique seule : seul le couple compte.
- Mettre les colonnes dans le désordre dans l'index : l'ordre compte pour la recherche.

## À retenir

- Clé composite : plusieurs colonnes, une seule clé.
- Chaque combinaison doit être unique.
- L'ordre des colonnes compte pour les index.
- Une clé composite compte au moins deux colonnes.
- La combinaison des colonnes doit être unique.
