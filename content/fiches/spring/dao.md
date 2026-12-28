---
mot: DAO
titre: "DAO"
niveau: 1
voir_aussi: ["INTERFACE", "JACKSON"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Un DAO sépare l'accès aux données de la logique métier."
    reponse: vrai
    explication: "Cette séparation facilite les tests et les changements."
    phrase: "Le DAO isole la base"
  - affirmation: "Un DAO contient les règles métier de l'application."
    reponse: faux
    explication: "Il se limite à l'accès aux données."
    phrase: "Y mettre la logique métier : un DAO ne s'occupe que de l'accès aux données."
---

## Définition

Objet qui **isole** l'accès aux données d'une base, pour séparer la persistance de la logique métier.

## Analogie

Comme un bibliothécaire qui va chercher les livres pour le lecteur.

## En Java

```java
public interface ChatDao {
    Chat trouver(long id); // accès aux données
}
```

## Pièges courants

- Y mettre la logique métier : un DAO ne s'occupe que de l'accès aux données.
- Le prendre pour un framework : c'est un patron de conception.

## À retenir

- Le DAO isole la base
- Il facilite les tests
