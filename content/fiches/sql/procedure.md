---
mot: PROCEDURE
titre: Procédure stockée
niveau: 3
voir_aussi: [TRIGGER, JDBC, TRANSACTION]
docs:
  - titre: Documentation PostgreSQL – CREATE PROCEDURE
    url: https://www.postgresql.org/docs/current/sql-createprocedure.html
  - titre: The Java Tutorials (JDBC) – Using Stored Procedures
    url: https://docs.oracle.com/javase/tutorial/jdbc/basics/storedprocedures.html
defis:
  - affirmation: "Le langage des procédures stockées est le même dans toutes les bases."
    reponse: faux
    explication: "Il n'est pas standard : l'application se lie à une base."
    phrase: "Lier l'application à une base précise (le langage des procédures n'est pas standard)."
  - affirmation: "En Java, une procédure stockée s'appelle avec `CallableStatement`."
    reponse: vrai
    explication: "Via `CALL`."
    phrase: "`CallableStatement` en Java."
---

## Définition

Une **procédure stockée** est un programme enregistré **dans la base** et appelé par son nom (`CALL …`). Elle s'exécute au plus près des données, sans aller-retour réseau à chaque requête. En Java, on l'appelle avec un `CallableStatement`. Revers : la logique est répartie entre l'application et la base, et plus difficile à tester.

## Analogie

Un plat « du jour » préparé en cuisine : on le commande par son nom, et toute la recette s'exécute en cuisine, sans que le serveur fasse des allers-retours pour chaque ingrédient.

## En Java

```java
import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Types;

class Primes {
    // Côté base (PostgreSQL) :
    // CREATE PROCEDURE calculer_primes(annee int, OUT total numeric) LANGUAGE plpgsql AS $$ … $$;
    static double calculer(Connection cx, int annee) throws SQLException {
        try (CallableStatement st = cx.prepareCall("CALL calculer_primes(?, ?)")) {
            st.setInt(1, annee);
            st.registerOutParameter(2, Types.NUMERIC);
            st.execute();
            return st.getDouble(2);
        }
    }
}
```

## Pièges courants

- Mettre toute la logique métier dans des procédures : difficile à versionner, tester et déboguer.
- Lier l'application à une base précise (le langage des procédures n'est pas standard).
- Oublier de versionner les procédures avec les migrations.

## À retenir

- Programme stocké dans la base, appelé par `CALL`.
- `CallableStatement` en Java.
- Utile pour des traitements lourds sur beaucoup de données.
