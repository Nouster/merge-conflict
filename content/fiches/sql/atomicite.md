---
mot: ATOMICITE
titre: Atomicité
niveau: 3
voir_aussi: [ACID, TRANSACTION, ROLLBACK]
docs:
  - titre: Wikipédia – Propriétés ACID
    url: https://fr.wikipedia.org/wiki/Propri%C3%A9t%C3%A9s_ACID
defis:
  - affirmation: "Si la base plante au milieu d'une transaction, la première moitié reste enregistrée."
    reponse: faux
    explication: "L'atomicité garantit que rien n'est gardé."
    phrase: "Une transaction s'applique en entier ou pas du tout."
  - affirmation: "Un virement est l'exemple type : débit et crédit passent ensemble ou pas du tout."
    reponse: vrai
    explication: "Tout ou rien."
    phrase: "Un virement est l'exemple type de l'atomicité."
---

## Définition

L'**atomicité** est le « A » d'ACID : une transaction s'applique **en entier ou pas du tout**. Une panne ou une erreur au milieu, et tout ce qu'elle avait commencé est défait.

## Analogie

Un virement bancaire : l'argent ne peut pas quitter un compte sans arriver sur l'autre.

## En pratique

```sql
CREATE TABLE compte (id INTEGER PRIMARY KEY, solde REAL CHECK (solde >= 0));
INSERT INTO compte VALUES (1, 100), (2, 0);
BEGIN;
UPDATE compte SET solde = solde - 30 WHERE id = 1;
UPDATE compte SET solde = solde + 30 WHERE id = 2;
COMMIT;   -- les deux, ou aucun
```

## Pièges courants

- Enchaîner deux `UPDATE` liés hors transaction : une panne entre les deux laisse la base fausse.
- Croire qu'une erreur annule toute seule la transaction dans tous les cas : on fait `ROLLBACK`.

## À retenir

- Une transaction s'applique en entier ou pas du tout.
- Un virement est l'exemple type de l'atomicité.
