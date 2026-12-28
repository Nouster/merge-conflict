---
mot: ORIGINS
titre: "Origines (CORS)"
niveau: 3
voir_aussi: ["CONSTRAINT", "WEB"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Le navigateur refuse une réponse dont l'origine n'est pas autorisée."
    reponse: vrai
    explication: "C'est la règle appliquée par CORS côté navigateur."
    phrase: "Le navigateur applique la règle CORS"
  - affirmation: "CORS bloque toutes les requêtes venant de curl."
    reponse: faux
    explication: "curl n'est pas un navigateur et n'est pas soumis à CORS."
    phrase: "Tester avec `curl` : il ignore CORS, seul le navigateur l'applique."
---

## Définition

Liste des **origines** (schéma, domaine, port) autorisées à appeler l'API depuis un navigateur. Le navigateur refuse la réponse si l'origine de la page n'y figure pas.

## Analogie

Une liste d'invités : seuls les noms inscrits peuvent entrer.

## En Java

```java
public void configurer(CorsRegistry registry) {
    registry.addMapping("/**")
            .allowedOrigins("https://app.exemple.com"); // site autorisé
}
```

## Pièges courants

- Croire que CORS protège l'API : il limite seulement les pages web d'autres sites.
- Tester avec `curl` : il ignore CORS, seul le navigateur l'applique.

## À retenir

- Le navigateur applique la règle CORS
- Déclarer uniquement les origines de confiance
