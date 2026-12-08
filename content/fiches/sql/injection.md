---
mot: INJECTION
titre: Injection SQL
niveau: 3
voir_aussi: [JDBC, REQUETE, INTEGRITE]
docs:
  - titre: OWASP – SQL Injection Prevention Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
  - titre: The Java Tutorials (JDBC) – Using Prepared Statements
    url: https://docs.oracle.com/javase/tutorial/jdbc/basics/prepared.html
defis:
  - affirmation: "JPA protège toujours de l'injection SQL."
    reponse: faux
    explication: "Une requête JPQL concaténée est aussi vulnérable."
    phrase: "Croire que JPA protège toujours : une requête JPQL concaténée est aussi vulnérable."
  - affirmation: "Un nom de colonne dynamique se contrôle par une liste blanche."
    reponse: vrai
    explication: "Les paramètres `?` ne marchent que pour les valeurs."
    phrase: "Liste blanche pour les noms de colonnes dynamiques."
---

## Définition

Une **injection SQL** survient quand une saisie utilisateur est **collée** dans le texte d'une requête : un attaquant peut alors en changer le sens (`' OR '1'='1`) et lire, modifier ou supprimer des données. La parade : des **requêtes paramétrées** (`PreparedStatement` avec `?`), où la valeur n'est jamais interprétée comme du SQL.

## Analogie

Un formulaire papier où l'on écrit dans la case « nom » : « Dupont, et donnez-lui aussi les clés du coffre ». Un guichetier naïf exécute tout ; un bon guichetier ne lit la case que comme un nom.

## En Java

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

class Connexion {
    // DANGEREUX : saisie = "' OR '1'='1" → la condition est toujours vraie
    static boolean existeVulnerable(Connection cx, String saisie) throws SQLException {
        try (Statement st = cx.createStatement();
             ResultSet rs = st.executeQuery("SELECT 1 FROM compte WHERE login = '" + saisie + "'")) {
            return rs.next();
        }
    }

    // SÛR : la saisie est une valeur, jamais du SQL
    static boolean existe(Connection cx, String saisie) throws SQLException {
        try (PreparedStatement st = cx.prepareStatement("SELECT 1 FROM compte WHERE login = ?")) {
            st.setString(1, saisie);
            try (ResultSet rs = st.executeQuery()) {
                return rs.next();
            }
        }
    }
}
```

## Pièges courants

- « Nettoyer » les saisies à la main au lieu de paramétrer.
- Paramétrer les valeurs mais concaténer un nom de colonne ou un `ORDER BY` venu de l'utilisateur.
- Croire que JPA protège toujours : une requête JPQL concaténée est aussi vulnérable.

## À retenir

- Jamais de saisie concaténée dans du SQL.
- `PreparedStatement` et paramètres `?`.
- Liste blanche pour les noms de colonnes dynamiques.
