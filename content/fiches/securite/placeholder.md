---
mot: PLACEHOLDER
titre: Paramètre de requête préparée
niveau: 2
voir_aussi: [SQLI, CONCATENER, ASSAINIR]
docs:
  - titre: OWASP – Query Parameterization Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html
defis:
  - affirmation: "Un paramètre `?` peut remplacer un nom de table."
    reponse: faux
    explication: "Seulement une valeur."
    phrase: "Un paramètre remplace une valeur, jamais un nom de table."
  - affirmation: "Avec un paramètre, la saisie ne peut plus changer le sens de la requête."
    reponse: vrai
    explication: "Elle reste une valeur."
    phrase: "Avec un paramètre, la saisie ne peut plus changer le sens de la requête."
---

## Définition

Un **placeholder** (`?` ou `:nom`) réserve la place d'une **valeur** dans une requête préparée. La base reçoit d'abord la **structure**, puis les valeurs **à part** : une apostrophe ou `OR 1=1` restent du texte. Il ne remplace qu'une valeur, jamais un nom de table ou de colonne.

## Analogie

Un formulaire imprimé : on remplit les cases, on ne peut pas réécrire les questions.

## En Java

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

class Exemple {
    static ResultSet chercher(Connection c, String login) throws SQLException {
        PreparedStatement ps = c.prepareStatement("SELECT * FROM comptes WHERE login = ?");
        ps.setString(1, login);   // la saisie reste une valeur
        return ps.executeQuery();
    }
}
```

## Pièges courants

- Préparer la requête mais y coller quand même la saisie.
- Utiliser un paramètre pour un nom de colonne de tri : il faut une liste autorisée.

## À retenir

- Avec un paramètre, la saisie ne peut plus changer le sens de la requête.
- Un paramètre remplace une valeur, jamais un nom de table.
