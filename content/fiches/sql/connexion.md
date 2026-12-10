---
mot: CONNEXION
titre: Connexion
niveau: 3
voir_aussi: [POOL, DRIVER, JDBC]
docs:
  - titre: Documentation Java – Connection
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.sql/java/sql/Connection.html
defis:
  - affirmation: "Une connexion se referme toute seule à la fin de la méthode."
    reponse: faux
    explication: "Il faut la fermer, avec try-with-resources."
    phrase: "Oublier de la fermer : la base finit par refuser les nouvelles connexions."
  - affirmation: "Une transaction appartient à une connexion."
    reponse: vrai
    explication: "`commit()` et `rollback()` se font sur elle."
    phrase: "Une transaction appartient à une connexion."
---

## Définition

Une **connexion** est le **lien ouvert** entre l'application et la base. Les requêtes et les **transactions** passent par elle. L'ouvrir coûte cher : on la réutilise (pool) et on la **ferme** toujours.

## Analogie

Une ligne téléphonique : on compose une fois, on parle, et on raccroche à la fin.

## En Java

```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

class Session {
    static void travailler(String url) throws SQLException {
        try (Connection cx = DriverManager.getConnection(url)) {
            cx.setAutoCommit(false);
            // ... requêtes ...
            cx.commit();
        }   // fermée ici, même en cas d'erreur
    }
}
```

## Pièges courants

- Oublier de la fermer : la base finit par refuser les nouvelles connexions.
- En ouvrir une par requête sans pool.

## À retenir

- Une connexion se ferme toujours, avec try-with-resources.
- Une transaction appartient à une connexion.
