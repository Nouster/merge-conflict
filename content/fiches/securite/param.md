---
mot: PARAM
titre: Paramètre de requête
niveau: 2
voir_aussi: [SQLI, PLACEHOLDER, BINDING]
docs:
  - titre: OWASP – SQL Injection Prevention
    url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
defis:
  - affirmation: "Un paramètre lié est réinterprété comme du SQL."
    reponse: faux
    explication: "La valeur est transmise à part de la requête."
    phrase: "Un paramètre lié reste une donnée."
  - affirmation: "Un nom de colonne ne peut pas être passé en paramètre lié."
    reponse: vrai
    explication: "Seules les valeurs le peuvent."
    phrase: "Pour un nom de colonne, on choisit dans une liste autorisée."
---

## Définition

Un **paramètre** est une valeur fournie **séparément du texte de la commande**. Dans une requête préparée, le moteur connaît la structure avant de recevoir la valeur : elle ne peut pas la changer.

## Analogie

Un formulaire à cases : quoi que tu écrives dans la case « nom », tu ne modifies pas les questions.

## En Java

```java
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

class Recherche {
    static PreparedStatement parNom(Connection c, String nom) throws SQLException {
        PreparedStatement ps = c.prepareStatement("SELECT * FROM users WHERE nom = ?");
        ps.setString(1, nom);   // la valeur ne devient jamais du SQL
        return ps;
    }
}
```

## Pièges courants

- Préparer une requête puis y concaténer quand même une valeur.
- Croire qu'un paramètre d'URL est sûr parce que l'utilisateur ne le voit pas dans un formulaire.

## À retenir

- Un paramètre lié reste une donnée.
- Pour un nom de colonne, on choisit dans une liste autorisée.
- Les valeurs passent en paramètres, jamais par concaténation.
- Tout paramètre reçu d'un client est hostile par défaut.
