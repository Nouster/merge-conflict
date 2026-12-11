---
mot: CURSEUR
titre: Curseur
niveau: 3
voir_aussi: [JDBC, SELECT, TRANSACTION]
docs:
  - titre: The Java Tutorials (JDBC) – Retrieving and Modifying Values from Result Sets
    url: https://docs.oracle.com/javase/tutorial/jdbc/basics/retrieving.html
  - titre: Documentation PostgreSQL – Cursors
    url: https://www.postgresql.org/docs/current/plpgsql-cursors.html
defis:
  - affirmation: "Charger un million de lignes dans une `List` peut provoquer `OutOfMemoryError`."
    reponse: vrai
    explication: "Un curseur les parcourt une par une."
    phrase: "Charger un million de lignes dans une `List` : `OutOfMemoryError`."
  - affirmation: "Une requête par ligne dans la boucle est une bonne pratique."
    reponse: faux
    explication: "C'est le problème N+1."
    phrase: "Faire une requête par ligne dans la boucle (problème N+1)."
---

## Définition

Un **curseur** parcourt le résultat d'une requête **ligne par ligne**, au lieu de tout charger en mémoire d'un coup. En JDBC, le `ResultSet` joue ce rôle : `next()` avance d'une ligne. Pour de très gros volumes, on règle `setFetchSize(…)` pour que le pilote rapatrie les lignes par paquets.

## Analogie

Lire un rouleau de papyrus : on le déroule petit à petit, sans avoir besoin de l'étaler en entier sur la table.

## En Java

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

class Export {
    static long exporter(Connection cx) throws SQLException {
        cx.setAutoCommit(false);                 // nécessaire au fetch par paquets avec PostgreSQL
        long lignes = 0;
        try (PreparedStatement st = cx.prepareStatement("SELECT id, nom FROM client ORDER BY id")) {
            st.setFetchSize(500);                // 500 lignes à la fois, pas tout le million
            try (ResultSet rs = st.executeQuery()) {
                while (rs.next()) {              // le curseur avance ligne par ligne
                    String ligne = rs.getLong("id") + ";" + rs.getString("nom");
                    lignes++;
                }
            }
        }
        cx.commit();
        return lignes;
    }
}
```

## Pièges courants

- Charger un million de lignes dans une `List` : `OutOfMemoryError`.
- Oublier de fermer le `ResultSet`.
- Faire une requête par ligne dans la boucle (problème N+1).

## À retenir

- Parcours ligne par ligne.
- `ResultSet.next()` en JDBC.
- `setFetchSize` pour les gros volumes.
