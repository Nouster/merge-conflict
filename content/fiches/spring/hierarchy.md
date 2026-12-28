---
mot: HIERARCHY
titre: "Hiérarchie de rôles"
niveau: 3
voir_aussi: ["MIGRATION", "RESOURCE"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Avec ROLE_ADMIN > ROLE_USER, un admin a les droits user."
    reponse: vrai
    explication: "La hiérarchie transmet les droits du rôle supérieur."
    phrase: "Le signe > indique l'héritage"
  - affirmation: "Avec ROLE_ADMIN > ROLE_USER, un user a les droits admin."
    reponse: faux
    explication: "L'héritage va du rôle supérieur vers celui qu'il domine."
    phrase: "L'héritage va du rôle supérieur vers le bas"
---

## Définition

Relation entre rôles Spring Security : un rôle **supérieur** hérite des droits des rôles qu'il domine. Déclarée avec `RoleHierarchy`, elle évite de répéter les règles.

## Analogie

Un chef d'équipe qui peut faire tout ce que fait son équipe.

## En Java

```java
@Bean
RoleHierarchy roleHierarchy() {
    return RoleHierarchyImpl.fromHierarchy("ROLE_ADMIN > ROLE_USER"); // admin hérite de user
}
```

## Pièges courants

- Inverser le sens : `ADMIN` hérite des droits de `USER`, pas le contraire.
- Répéter les droits de chaque rôle : la hiérarchie sert à l'éviter.

## À retenir

- Le signe > indique l'héritage
- L'héritage va du rôle supérieur vers le bas
