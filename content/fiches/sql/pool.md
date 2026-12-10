---
mot: POOL
titre: Pool de connexions
niveau: 3
voir_aussi: [CONNEXION, JDBC, DRIVER]
docs:
  - titre: Documentation Java – DataSource
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.sql/javax/sql/DataSource.html
defis:
  - affirmation: "Avec un pool, `close()` coupe la connexion avec la base."
    reponse: faux
    explication: "Il la rend au pool, qui la garde ouverte."
    phrase: "`close()` rend la connexion au pool."
  - affirmation: "Une connexion jamais rendue finit par épuiser le pool."
    reponse: vrai
    explication: "L'application attend alors indéfiniment."
    phrase: "Oublier de fermer une connexion empruntée : le pool s'épuise."
---

## Définition

Un **pool de connexions** garde des connexions **déjà ouvertes**. L'application en **emprunte** une, puis la **rend** avec `close()`. On évite le coût d'ouvrir une connexion à chaque requête.

## Analogie

Les vélos en libre-service : on en prend un à la borne, on le rend après, au lieu d'en acheter un par trajet.

## En Java

```java
import java.sql.Connection;
import java.sql.SQLException;
import javax.sql.DataSource;

class Depot {
    private final DataSource pool;   // HikariCP, par exemple
    Depot(DataSource pool) { this.pool = pool; }

    int compter() throws SQLException {
        try (Connection cx = pool.getConnection();          // emprunt
             var rs = cx.createStatement().executeQuery("SELECT count(*) FROM client")) {
            rs.next();
            return rs.getInt(1);
        }                                                   // close() : rendue au pool
    }
}
```

## Pièges courants

- Oublier de fermer une connexion empruntée : le pool s'épuise.
- Faire un pool énorme : la base s'effondre sous trop de connexions.

## À retenir

- Un pool garde des connexions ouvertes et les prête.
- `close()` rend la connexion au pool.
