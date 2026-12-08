---
mot: TRANSACTION
titre: Transaction
niveau: 3
voir_aussi: [ACID, ROLLBACK, VERROU]
docs:
  - titre: Documentation PostgreSQL – Transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
  - titre: The Java Tutorials (JDBC) – Using Transactions
    url: https://docs.oracle.com/javase/tutorial/jdbc/basics/transactions.html
defis:
  - affirmation: "Garder une transaction ouverte pendant une saisie utilisateur est sans effet."
    reponse: faux
    explication: "Elle bloque les autres."
    phrase: "Garder une transaction ouverte longtemps (pendant une saisie utilisateur) : elle bloque les autres."
  - affirmation: "En auto-commit, une panne au milieu peut laisser des données incohérentes."
    reponse: vrai
    explication: "Chaque requête est validée seule."
    phrase: "Laisser l'auto-commit : chaque requête est validée seule, une panne au milieu laisse des données incohérentes."
---

## Définition

Une **transaction** regroupe plusieurs opérations qui doivent réussir **toutes ensemble ou pas du tout**. On l'ouvre (`BEGIN`), on enchaîne les requêtes, puis on valide (**`COMMIT`**) ou on annule tout (**`ROLLBACK`**). En JDBC : `setAutoCommit(false)`, puis `commit()` ou `rollback()`.

## Analogie

Un virement : débiter un compte et créditer l'autre. Si la seconde étape échoue, la première doit être annulée, sinon de l'argent disparaît.

## En pratique

```sql
CREATE TABLE compte (id INTEGER PRIMARY KEY, solde REAL CHECK (solde >= 0));
INSERT INTO compte VALUES (1, 100), (2, 0);
BEGIN;
UPDATE compte SET solde = solde - 30 WHERE id = 1;
UPDATE compte SET solde = solde + 30 WHERE id = 2;
COMMIT;
SELECT * FROM compte;      -- 70 / 30
```

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

class Virement {
    static void virer(Connection cx, long de, long vers, double montant) throws SQLException {
        cx.setAutoCommit(false);
        try (PreparedStatement debit = cx.prepareStatement("UPDATE compte SET solde = solde - ? WHERE id = ?");
             PreparedStatement credit = cx.prepareStatement("UPDATE compte SET solde = solde + ? WHERE id = ?")) {
            debit.setDouble(1, montant);
            debit.setLong(2, de);
            debit.executeUpdate();
            credit.setDouble(1, montant);
            credit.setLong(2, vers);
            credit.executeUpdate();
            cx.commit();
        } catch (SQLException e) {
            cx.rollback();      // tout ou rien
            throw e;
        }
    }
}
```

## Pièges courants

- Laisser l'auto-commit : chaque requête est validée seule, une panne au milieu laisse des données incohérentes.
- Garder une transaction ouverte longtemps (pendant une saisie utilisateur) : elle bloque les autres.
- Oublier le `rollback` en cas d'exception.

## À retenir

- Tout ou rien.
- `BEGIN` … `COMMIT` / `ROLLBACK`.
- Courtes, et annulées en cas d'erreur.
