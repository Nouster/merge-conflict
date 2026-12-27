---
mot: BRIDGE
titre: BRIDGE
niveau: 2
voir_aussi: [JOINTURE, RELATION]
docs:
  - titre: Documentation PostgreSQL – Clés étrangères
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Créer une table de liaison pour un lien un à plusieurs est obligatoire."
    reponse: faux
    explication: "Une clé étrangère suffit dans ce cas."
    phrase: "Créer une table de liaison pour un lien un à plusieurs : une clé étrangère suffit."
  - affirmation: "Une table de liaison relie deux tables en plusieurs à plusieurs."
    reponse: vrai
    explication: "Chaque ligne relie un élève à un cours."
    phrase: "Une ligne relie un élève à un cours."
---

## Définition

Une **table de liaison** (surnom anglais : *bridge*) relie deux tables dans une relation plusieurs à plusieurs. Chaque ligne associe une ligne de chaque table, et la clé primaire est souvent la paire des deux clés étrangères.

## Analogie

C'est comme une fiche d'inscription : un élève peut suivre plusieurs cours, et un cours compte plusieurs élèves. La fiche indique chaque paire. L'analogie ne va pas plus loin : la table de liaison peut aussi porter des données propres, comme une note.

## En pratique

```sql
CREATE TABLE etudiant (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE cours (id INTEGER PRIMARY KEY, titre TEXT);
CREATE TABLE inscription (
  etudiant_id INTEGER REFERENCES etudiant (id),
  cours_id INTEGER REFERENCES cours (id),
  PRIMARY KEY (etudiant_id, cours_id)
);
INSERT INTO etudiant VALUES (1, 'Ada'), (2, 'Alan');
INSERT INTO cours VALUES (1, 'SQL'), (2, 'Java');
INSERT INTO inscription VALUES (1, 1), (1, 2), (2, 1);

SELECT e.nom, c.titre
FROM inscription i
JOIN etudiant e ON e.id = i.etudiant_id
JOIN cours c ON c.id = i.cours_id;
```

## Pièges courants

- Créer une table de liaison pour un lien un à plusieurs : une clé étrangère suffit.
- Oublier la clé primaire de la paire, ce qui laisse passer deux fois la même inscription.

## À retenir

- Plusieurs à plusieurs : une table de liaison au milieu.
- Chaque ligne relie un élève à un cours.
- Les deux clés étrangères forment souvent la clé primaire.
- Une ligne relie un élève à un cours.
