---
mot: DEFERRED
titre: DEFERRED
niveau: 2
voir_aussi: [COMMIT, CONSTRAINT, TRANSACTION]
docs:
  - titre: Documentation PostgreSQL – SET CONSTRAINTS
    url: https://www.postgresql.org/docs/current/sql-set-constraints.html
defis:
  - affirmation: "Une contrainte différée n'est jamais vérifiée."
    reponse: faux
    explication: "Elle est vérifiée à la validation de la transaction."
    phrase: "Elle n'est vérifiée qu'à la validation."
  - affirmation: "Une contrainte différée peut être violée pendant une transaction."
    reponse: vrai
    explication: "Tant qu'on n'a pas validé, la violation reste permise."
    phrase: "Pendant la transaction, la violation reste permise."
---

## Définition

Une contrainte **différée** (`DEFERRABLE INITIALLY DEFERRED`) n'est vérifiée qu'à la validation de la transaction, pas ligne par ligne. Elle permet d'insérer des données dans un ordre qui ne respecte pas la dépendance, tant que tout est correct au `COMMIT`.

## Analogie

C'est un formulaire qu'on remplit en plusieurs fois : le contrôle des pièces se fait à la fin, au moment de l'envoi. L'analogie ne dit pas que la règle est ignorée : elle est vraiment testée au `COMMIT`.

## En pratique

```text
-- PostgreSQL : clé étrangère vérifiée au COMMIT
ALTER TABLE commande ADD CONSTRAINT fk_client
  FOREIGN KEY (client_id) REFERENCES client (id)
  DEFERRABLE INITIALLY DEFERRED;

BEGIN;
INSERT INTO commande (id, client_id) VALUES (1, 99);  -- accepté pour l'instant
INSERT INTO client (id) VALUES (99);
COMMIT;  -- la contrainte est vérifiée ici
```

## Pièges courants

- Croire qu'une contrainte différée n'est jamais vérifiée : elle l'est au `COMMIT`.
- Oublier qu'une erreur n'apparaît qu'au `COMMIT`, donc loin de la ligne fautive.

## À retenir

- Différée = vérifiée à la validation.
- Elle n'existe pas partout : PostgreSQL et Oracle la connaissent, MySQL non.
- Une violation fait échouer le `COMMIT`.
- Elle n'est vérifiée qu'à la validation.
- Pendant la transaction, la violation reste permise.
