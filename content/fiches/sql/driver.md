---
mot: DRIVER
titre: Pilote (driver)
niveau: 3
voir_aussi: [JDBC, CONNEXION, POOL]
docs:
  - titre: Documentation Java – DriverManager
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.sql/java/sql/DriverManager.html
defis:
  - affirmation: "Java sait parler à toutes les bases sans bibliothèque en plus."
    reponse: faux
    explication: "Il faut le pilote de la base dans le projet."
    phrase: "Oublier le pilote dans les dépendances : « No suitable driver found »."
  - affirmation: "Le préfixe de l'URL (`jdbc:sqlite:`, `jdbc:postgresql:`) choisit le pilote."
    reponse: vrai
    explication: "`DriverManager` cherche celui qui l'accepte."
    phrase: "Le préfixe de l'URL choisit le pilote."
---

## Définition

Un **pilote** (*driver*) JDBC est la bibliothèque qui traduit les appels JDBC pour **une base précise**. L'URL de connexion (`jdbc:sqlite:...`) dit lequel utiliser.

## Analogie

L'adaptateur de prise en voyage : la même prise, un adaptateur par pays.

## En Java

```java
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

class Ouverture {
    static Connection ouvrir() throws SQLException {
        // le pilote sqlite-jdbc doit être dans les dépendances du projet
        return DriverManager.getConnection("jdbc:sqlite:boutique.db");
    }
}
```

## Pièges courants

- Oublier le pilote dans les dépendances : « No suitable driver found ».
- Garder un vieux pilote : il ignore les nouveautés de la base.

## À retenir

- Le préfixe de l'URL choisit le pilote.
- Chaque base a son pilote JDBC.
