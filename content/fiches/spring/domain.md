---
mot: DOMAIN
titre: "Domaine (entités)"
niveau: 3
voir_aussi: ["DEPENDSON", "WEB"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Boot scanne par défaut les entités sous le package principal."
    reponse: vrai
    explication: "Le package de la classe @SpringBootApplication sert de racine."
    phrase: "Le domaine ne dépend pas de la couche web"
  - affirmation: "Le domaine doit contenir les contrôleurs HTTP."
    reponse: faux
    explication: "Les contrôleurs sont dans la couche web."
    phrase: "Y mettre les contrôleurs : le domaine ne connaît ni HTTP ni l'affichage."
---

## Définition

Couche qui **modélise le métier** : entités JPA, règles et objets du problème, indépendante de l'affichage. Boot scanne ses entités sous le package principal.

## Analogie

Le plan d'une maison, indépendant de la couleur des murs.

## En Java

```java
@Entity // entité JPA, trouvée par le scan
public class Client {
    @Id private Long id;
}
```

## Pièges courants

- Y mettre les contrôleurs : le domaine ne connaît ni HTTP ni l'affichage.
- Oublier `@Id` dans une entité : JPA refuse de démarrer.

## À retenir

- Le domaine ne dépend pas de la couche web
- Les entités sont scannées sous le package principal
