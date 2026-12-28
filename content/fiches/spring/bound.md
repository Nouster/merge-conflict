---
mot: BOUND
titre: "Propriété liée"
niveau: 3
voir_aussi: ["ORIGINS", "CONSTRAINT"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Une liaison de propriétés se fait au démarrage."
    reponse: vrai
    explication: "Les valeurs sont lues et affectées à l'objet typé."
    phrase: "La liaison a lieu une fois au démarrage"
  - affirmation: "Une propriété liée est relue à chaque requête."
    reponse: faux
    explication: "La liaison se fait une fois, au démarrage."
    phrase: "Croire que la liaison se refait à chaque appel : elle a lieu une fois, au démarrage."
---

## Définition

Propriété de configuration **liée** à un champ ou à un objet typé au démarrage, par exemple via `@ConfigurationProperties`. Une valeur invalide fait échouer le démarrage.

## Analogie

Une étiquette collée sur un tiroir : le contenu est rangé au bon endroit.

## En Java

```java
@ConfigurationProperties(prefix = "app")
public class AppProps {
    private String nom; // lié à app.nom
}
```

## Pièges courants

- Croire que la liaison se refait à chaque appel : elle a lieu une fois, au démarrage.
- Croire qu'une propriété absente bloque le démarrage : le champ garde sa valeur par défaut, sauf contrainte.

## À retenir

- La liaison a lieu une fois au démarrage
- Le préfixe relie les clés aux champs
