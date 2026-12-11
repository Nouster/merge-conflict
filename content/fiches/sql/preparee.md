---
mot: PREPAREE
titre: Requête préparée
niveau: 3
voir_aussi: [INJECTION, MARQUEUR, JDBC]
docs:
  - titre: OWASP – Prévenir l'injection SQL
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Une requête préparée protège même si on y colle la saisie avec `+`."
    reponse: faux
    explication: "Seules les valeurs passées par `setString` sont protégées."
    phrase: "Préparer la requête mais y coller quand même la saisie avec `+` : la protection disparaît."
  - affirmation: "Avec une requête préparée, la valeur ne peut pas changer la structure de la requête."
    reponse: vrai
    explication: "Elle reste une donnée."
    phrase: "Avec une requête préparée, une valeur ne peut pas changer la requête."
---

## Définition

Une **requête préparée** envoie d'abord le SQL avec des **marqueurs** `?`, puis les **valeurs à part**. La base ne lit jamais une valeur comme du code : c'est la parade principale contre l'**injection SQL**.

## Analogie

Un formulaire officiel : tu remplis les cases, tu ne réécris pas les questions.

## En Java

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

class Connexion {
    static boolean existe(Connection cx, String email) throws SQLException {
        try (PreparedStatement st = cx.prepareStatement("SELECT 1 FROM client WHERE email = ?")) {
            st.setString(1, email);   // jamais "... WHERE email = '" + email + "'"
            try (ResultSet rs = st.executeQuery()) {
                return rs.next();
            }
        }
    }
}
```

## Pièges courants

- Préparer la requête mais y coller quand même la saisie avec `+` : la protection disparaît.
- Croire qu'elle protège un nom de table ou de colonne passé en paramètre : impossible.

## À retenir

- Avec une requête préparée, une valeur ne peut pas changer la requête.
- C'est la parade principale contre l'injection SQL.
