---
mot: BINDING
titre: Liaison de paramètres
niveau: 2
voir_aussi: [PARAM, PLACEHOLDER, SQLI]
docs:
  - titre: OWASP – Query Parameterization
    url: https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html
defis:
  - affirmation: "La liaison de paramètres consiste à insérer la valeur dans le texte SQL."
    reponse: faux
    explication: "La valeur reste séparée."
    phrase: "La liaison transmet la valeur à part."
  - affirmation: "La liaison protège même si la valeur contient une apostrophe."
    reponse: vrai
    explication: "Elle n'est jamais analysée comme SQL."
    phrase: "Une apostrophe liée reste un caractère."
---

## Définition

Le **binding** **associe une valeur à un marqueur** d'une requête préparée. Le code SQL et les données voyagent séparément, ce qui ferme l'injection.

## Analogie

Remplir des cases prévues au lieu d'écrire dans la marge du contrat.

## En Java

```java
import java.sql.PreparedStatement;
import java.sql.SQLException;

class Liaison {
    static void lier(PreparedStatement ps, String email) throws SQLException {
        ps.setString(1, email);   // lie la valeur au premier « ? »
    }
}
```

## Pièges courants

- Croire qu'on peut lier un nom de table.
- Construire la clause ORDER BY avec la saisie.

## À retenir

- La liaison transmet la valeur à part.
- Une apostrophe liée reste un caractère.
- Un marqueur, une valeur liée.
- La structure ne change jamais.
