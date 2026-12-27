---
mot: CHILD
titre: Table enfant
niveau: 3
voir_aussi: [PARENT, CASCADE, REFERENCES]
docs:
  - titre: Documentation PostgreSQL – Contraintes
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "ON DELETE CASCADE protège les lignes enfants quand on supprime le parent."
    reponse: faux
    explication: "Il efface les lignes enfants en même temps que le parent, sans demander."
    phrase: "ON DELETE CASCADE efface les lignes enfants sans prévenir"
  - affirmation: "La table enfant porte la clé étrangère qui pointe vers la table parente."
    reponse: vrai
    explication: "C'est la ligne enfant qui référence le parent, pas l'inverse."
    phrase: "L'enfant porte la clé étrangère."
---

## Définition

La **table enfant** porte une **clé étrangère** qui pointe vers une table parente : une ligne enfant ne peut pas référencer un parent inexistant. La clause `ON DELETE` décide quoi faire quand le parent disparaît.

## Analogie

Une facture et ses lignes : une ligne de facture n'existe pas sans sa facture. Si on jette la facture, les lignes partent avec elle. L'analogie s'arrête là : dans la vraie vie, on archive plutôt que de jeter.

## En pratique

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id) ON DELETE CASCADE);
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1);
DELETE FROM client WHERE id = 1;
SELECT COUNT(*) FROM commande; -- 0 : la commande enfant a été effacée
```

## Pièges courants

- ON DELETE CASCADE efface les lignes enfants sans prévenir : on perd des données sans l'avoir demandé pour elles.
- Oublier que SQLite n'applique les clés étrangères qu'après PRAGMA foreign_keys = ON.

## À retenir

- L'enfant porte la clé étrangère.
- ON DELETE définit le sort des enfants (CASCADE, RESTRICT, SET NULL…).
- Le parent doit exister avant l'enfant.
