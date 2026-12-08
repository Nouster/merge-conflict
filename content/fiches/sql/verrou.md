---
mot: VERROU
titre: Verrou
niveau: 3
voir_aussi: [TRANSACTION, ACID, ROLLBACK]
docs:
  - titre: Documentation PostgreSQL – Explicit Locking
    url: https://www.postgresql.org/docs/current/explicit-locking.html
defis:
  - affirmation: "Lire puis écrire sans verrou peut faire réserver la même place à deux clients."
    reponse: vrai
    explication: "`SELECT … FOR UPDATE` l'évite."
    phrase: "Lire puis écrire sans verrou : deux clients réservent la même place."
  - affirmation: "Verrouiller des tables entières vaut mieux que verrouiller des lignes."
    reponse: faux
    explication: "On bloque tout le monde pour rien."
    phrase: "Verrouiller des tables entières au lieu de lignes."
---

## Définition

Un **verrou** empêche deux transactions de modifier les mêmes données en même temps. La base en pose automatiquement lors des écritures ; `SELECT … FOR UPDATE` en pose explicitement sur des lignes lues qu'on va modifier. Deux transactions qui s'attendent mutuellement forment un **interblocage** (*deadlock*) : la base en annule une.

## Analogie

La cabine d'essayage occupée : le verrou indique qu'il faut attendre. Si deux personnes attendent chacune la cabine de l'autre, il faut que l'une renonce.

## En Java

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

class Reservation {
    // Réserver la dernière place sans que deux clients l'obtiennent
    static boolean reserver(Connection cx, long seanceId) throws SQLException {
        cx.setAutoCommit(false);
        try (PreparedStatement lire = cx.prepareStatement(
                 "SELECT places FROM seance WHERE id = ? FOR UPDATE");   // verrou sur la ligne
             PreparedStatement maj = cx.prepareStatement(
                 "UPDATE seance SET places = places - 1 WHERE id = ?")) {
            lire.setLong(1, seanceId);
            try (ResultSet rs = lire.executeQuery()) {
                if (!rs.next() || rs.getInt("places") == 0) {
                    cx.rollback();
                    return false;
                }
            }
            maj.setLong(1, seanceId);
            maj.executeUpdate();
            cx.commit();      // libère le verrou
            return true;
        }
    }
}
```

## Pièges courants

- Lire puis écrire sans verrou : deux clients réservent la même place.
- Verrouiller des tables entières au lieu de lignes.
- Prendre les verrous dans un ordre différent selon le code : interblocages.

## À retenir

- Empêche les modifications simultanées.
- `SELECT … FOR UPDATE` avant de modifier ce qu'on a lu.
- Transactions courtes, verrous pris toujours dans le même ordre.
