---
mot: ROLE
titre: Rôle
niveau: 2
voir_aussi: [PRINCIPAL, AUTHORITY, ENDPOINT]
docs:
  - titre: Spring Security – Authorization
    url: https://docs.spring.io/spring-security/reference/servlet/authorization/index.html
defis:
  - affirmation: "Un utilisateur ne peut avoir qu'un seul rôle."
    reponse: faux
    explication: "Il peut en avoir plusieurs."
    phrase: "Écrire `hasRole(\"ROLE_ADMIN\")` : le préfixe est déjà ajouté."
  - affirmation: "`hasRole(\"ADMIN\")` n'autorise que ceux qui ont ce rôle."
    reponse: vrai
    explication: "Les autres reçoivent 403."
    phrase: "Étiquette de droits."
---

## Définition

Un **rôle** est une **étiquette de droits** (`ADMIN`, `USER`) attribuée à un utilisateur. On règle l'accès à une URL ou une méthode d'après elle. En interne, Spring ajoute le préfixe `ROLE_`.

## Analogie

Le badge de couleur d'un salon : « personnel » ouvre une porte que « visiteur » laisse fermée.

## En Java

```java
http.authorizeHttpRequests(a -> a
    .requestMatchers("/admin/**").hasRole("ADMIN")
    .anyRequest().authenticated());
```

## Pièges courants

- Écrire `hasRole("ROLE_ADMIN")` : le préfixe est déjà ajouté.
- Donner `ADMIN` à tout le monde « pour tester » et l'oublier en production.

## À retenir

- Étiquette de droits.
- Préfixe `ROLE_` géré en interne.
