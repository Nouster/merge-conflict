---
mot: JDBC
titre: JDBC
niveau: 3
voir_aussi: [INJECTION, CURSEUR, TRANSACTION]
docs:
  - titre: The Java Tutorials (JDBC) – JDBC Basics
    url: https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html
defis:
  - affirmation: "Ouvrir une connexion par requête est conseillé dans une application web."
    reponse: faux
    explication: "On utilise un pool comme HikariCP."
    phrase: "Ouvrir une connexion par requête sans pool (HikariCP) dans une application web."
  - affirmation: "try-with-resources ferme connexions et `ResultSet` automatiquement."
    reponse: vrai
    explication: "Sinon, la base finit par refuser les connexions."
    phrase: "Toujours try-with-resources."
---

## Définition

**JDBC** (*Java Database Connectivity*) est l'API standard de Java pour parler à une base de données. On obtient une `Connection` (avec une URL `jdbc:…`), on prépare des requêtes (`PreparedStatement`), on lit les résultats ligne par ligne (`ResultSet`). Chaque base fournit son **pilote**. JPA et Spring Data s'appuient dessus.

## Analogie

Une prise universelle : votre appareil Java a toujours la même fiche, et chaque base fournit l'adaptateur pour son propre réseau électrique.

## En Java

```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

class ClientsJdbc {
    static List<String> nomsDe(String ville) throws SQLException {
        String url = "jdbc:postgresql://localhost:5432/boutique";
        List<String> noms = new ArrayList<>();
        try (Connection cx = DriverManager.getConnection(url, "app", "secret");
             PreparedStatement st = cx.prepareStatement("SELECT nom FROM client WHERE ville = ?")) {
            st.setString(1, ville);
            try (ResultSet rs = st.executeQuery()) {
                while (rs.next()) noms.add(rs.getString("nom"));
            }
        }   // try-with-resources : tout est fermé, même en cas d'erreur
        return noms;
    }
}
```

## Pièges courants

- Oublier de fermer connexions et `ResultSet` : la base finit par refuser les connexions.
- Concaténer des valeurs dans le SQL au lieu de `PreparedStatement`.
- Ouvrir une connexion par requête sans pool (HikariCP) dans une application web.

## À retenir

- `Connection` → `PreparedStatement` → `ResultSet`.
- Toujours try-with-resources.
- Toujours des paramètres `?`.
