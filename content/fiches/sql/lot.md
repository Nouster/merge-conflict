---
mot: LOT
titre: Traitement par lot
niveau: 3
voir_aussi: [TRANSACTION, JDBC, INSERT]
docs:
  - titre: Documentation Java – Statement.addBatch
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.sql/java/sql/Statement.html#addBatch(java.lang.String)
defis:
  - affirmation: "Insérer 10 000 lignes une à une hors transaction est aussi rapide qu'en lot."
    reponse: faux
    explication: "Chaque `INSERT` devient sa propre transaction : bien plus lent."
    phrase: "Une transaction autour du lot évite une validation par ligne."
  - affirmation: "En JDBC, `addBatch()` puis `executeBatch()` envoient les lignes en une fois."
    reponse: vrai
    explication: "Moins d'allers-retours avec la base."
    phrase: "En JDBC, `addBatch()` puis `executeBatch()` envoient les lignes en une fois."
---

## Définition

Un **traitement par lot** regroupe beaucoup d'opérations pour les envoyer **d'un coup**, souvent dans **une seule transaction**. On évite un aller-retour et une validation par ligne.

## Analogie

Poster 100 lettres en une fois au guichet, au lieu de faire 100 fois la queue.

## En Java

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.List;

class Import {
    static void importer(Connection cx, List<String> noms) throws SQLException {
        cx.setAutoCommit(false);
        try (PreparedStatement st = cx.prepareStatement("INSERT INTO client (nom) VALUES (?)")) {
            for (String nom : noms) {
                st.setString(1, nom);
                st.addBatch();
            }
            st.executeBatch();
            cx.commit();
        } catch (SQLException e) {
            cx.rollback();
            throw e;
        }
    }
}
```

## Pièges courants

- Insérer ligne par ligne en mode auto-commit : chaque ligne paie une validation.
- Faire un seul lot géant d'un million de lignes : on découpe en paquets.

## À retenir

- Une transaction autour du lot évite une validation par ligne.
- En JDBC, `addBatch()` puis `executeBatch()` envoient les lignes en une fois.
