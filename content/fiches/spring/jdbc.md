---
mot: JDBC
titre: "JDBC"
niveau: 2
voir_aussi: ["CRITERIA", "FAKE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "JPA s'appuie sur JDBC pour parler à la base."
    reponse: vrai
    explication: "La couche JPA finit par exécuter du SQL via JDBC."
    phrase: "Un PreparedStatement protège des injections SQL."
  - affirmation: "JDBC est une base de données indépendante."
    reponse: faux
    explication: "C'est une API d'accès, la base reste séparée."
    phrase: "JPA ne remplace pas JDBC, elle s'appuie dessus."
---

## Définition

API Java standard pour **exécuter du SQL** sur une base, via un **pilote** propre à chaque base.

## Analogie

Comme le standard des prises électriques : chaque appareil s'y branche, quel que soit le fabricant.

## En Java

```java
Connection con = DriverManager.getConnection(url, user, mdp);
PreparedStatement ps = con.prepareStatement("SELECT * FROM produit");
```

## Pièges courants

- JPA ne remplace pas JDBC, elle s'appuie dessus.
- Concaténer des valeurs dans le SQL ouvre une faille d'injection.

## À retenir

- Un PreparedStatement protège des injections SQL.
- Le pilote fait le lien avec la base.
