---
mot: ORPHELIN
titre: Ligne orpheline
niveau: 2
voir_aussi: [ETRANGERE, LEFT, CASCADE]
docs:
  - titre: Documentation SQLite – Clés étrangères
    url: https://www.sqlite.org/foreignkeys.html
defis:
  - affirmation: "SQLite empêche toujours les lignes orphelines."
    reponse: faux
    explication: "Seulement avec `PRAGMA foreign_keys = ON`."
    phrase: "Oublier d'activer les clés étrangères dans SQLite : rien n'empêche les orphelins."
  - affirmation: "`LEFT JOIN ... WHERE parent.id IS NULL` retrouve les orphelins."
    reponse: vrai
    explication: "Les lignes sans parent ont des `NULL` à droite."
    phrase: "`LEFT JOIN ... WHERE parent.id IS NULL` retrouve les orphelins."
---

## Définition

Une **ligne orpheline** a une clé étrangère qui pointe vers une ligne **qui n'existe plus**, comme une commande dont le client a été supprimé.

## Analogie

Un colis adressé à une maison démolie : il ne peut arriver nulle part.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY);
CREATE TABLE commande (id INTEGER, client_id INTEGER);
INSERT INTO client VALUES (1);
INSERT INTO commande VALUES (10, 1), (11, 2);
SELECT c.id FROM commande c LEFT JOIN client cl ON cl.id = c.client_id
WHERE cl.id IS NULL;   -- 11
```

## Pièges courants

- Oublier d'activer les clés étrangères dans SQLite : rien n'empêche les orphelins.
- Supprimer un parent sans décider du sort de ses enfants.

## À retenir

- `LEFT JOIN ... WHERE parent.id IS NULL` retrouve les orphelins.
- Une clé étrangère active les empêche de naître.
