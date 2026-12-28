---
mot: MYSQL
titre: "MySQL"
niveau: 1
voir_aussi: ["DIALECT", "SQL"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une URL jdbc:mysql désigne une base MySQL."
    reponse: vrai
    explication: "Le préfixe jdbc:mysql désigne ce moteur."
    phrase: "Moteur SQL libre"
  - affirmation: "MySQL est un framework Java pour les tests."
    reponse: faux
    explication: "C'est un moteur de base de données."
    phrase: "Confondre MySQL et SQL : MySQL est un serveur, SQL le langage."
---

## Définition

**MySQL** est un moteur de base relationnelle libre, branché à Spring via une URL JDBC et un pilote.

## Analogie

Comme un classeur robuste et très répandu dans les petites entreprises.

## En pratique

```properties
# URL JDBC d'une base MySQL locale
spring.datasource.url=jdbc:mysql://localhost:3306/shop
```

## Pièges courants

- Confondre MySQL et SQL : MySQL est un serveur, SQL le langage.
- Oublier le pilote dans les dépendances : la connexion échoue.

## À retenir

- Moteur SQL libre
- URL jdbc:mysql
