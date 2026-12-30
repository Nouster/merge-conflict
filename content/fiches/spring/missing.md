---
mot: MISSING
titre: "@ConditionalOnMissingBean"
niveau: 3
voir_aussi: ["ONBEAN", "DELAY"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "@ConditionalOnMissingBean ne crée le bean que s'il est absent."
    reponse: vrai
    explication: "Si un autre bean du type existe, le défaut est ignoré."
    phrase: "Un bean utilisateur prend le pas sur le défaut"
  - affirmation: "@ConditionalOnMissingBean crée toujours le bean, même en double."
    reponse: faux
    explication: "La condition empêche justement le doublon."
    phrase: "La confondre avec `@ConditionalOnProperty` : elle cherche un bean, pas une propriété."
---

## Définition

Condition d'auto-configuration : le bean n'est créé que si **aucun autre bean du même type** n'existe déjà. Elle permet de remplacer un défaut de Boot.

## Analogie

Un fauteuil de réserve, installé seulement si personne n'a apporté le sien.

## En Java

```java
@Bean
@ConditionalOnMissingBean // créé seulement si l'utilisateur n'en fournit pas
public ClientService clientService() {
    return new ClientService();
}
```

## Pièges courants

- La confondre avec `@ConditionalOnProperty` : elle cherche un bean, pas une propriété.
- L'utiliser hors d'une auto-configuration : le résultat dépend de l'ordre de chargement.

## À retenir

- Un bean utilisateur prend le pas sur le défaut
- L'ordre de chargement compte pour cette condition
