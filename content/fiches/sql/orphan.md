---
mot: ORPHAN
titre: Orphelin
niveau: 3
voir_aussi: [CHILD, PARENT, REFERENCES]
docs:
  - titre: Documentation PostgreSQL – Contraintes
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Un index sur la clé étrangère empêche la création de lignes orphelines."
    reponse: faux
    explication: "Un index accélère la recherche, il ne crée pas la contrainte."
    phrase: "Croire qu'un index résout le problème : un index accélère la recherche, il ne crée pas la contrainte."
  - affirmation: "Un orphelin est une ligne enfant qui ne correspond plus à aucun parent."
    reponse: vrai
    explication: "Son parent a disparu, ou sa clé pointe vers une valeur inexistante."
    phrase: "Un orphelin = enfant sans parent valide."
---

## Définition

Un **orphelin** est une ligne enfant dont le **parent n'existe plus**, ou dont la clé pointe vers une valeur inexistante. Une clé étrangère l'empêche ; sans elle, les orphelins s'accumulent.

## Analogie

Un tome de bande dessinée dont la série a été jetée. L'analogie s'arrête là : un tome peut aussi exister sans série depuis le départ.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE cmd (id INTEGER PRIMARY KEY, client_id INTEGER);
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO cmd VALUES (10, 1), (11, 2);

SELECT c.id FROM cmd c
WHERE NOT EXISTS (SELECT 1 FROM client p WHERE p.id = c.client_id); -- renvoie 11
```

## Pièges courants

- Supprimer le parent sans nettoyer ses enfants : les commandes restent sans client.
- Croire qu'un index résout le problème : un index accélère la recherche, il ne crée pas la contrainte.

## À retenir

- Un orphelin = enfant sans parent valide.
- La clé étrangère empêche d'en créer.
- On les repère avec NOT EXISTS.
