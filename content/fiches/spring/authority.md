---
mot: AUTHORITY
titre: Autorité
niveau: 2
voir_aussi: [ROLE, PRINCIPAL, ENDPOINT]
docs:
  - titre: Spring Security – Granted Authority
    url: https://docs.spring.io/spring-security/reference/servlet/authorization/architecture.html
defis:
  - affirmation: "Une autorité est toujours un rôle comme ADMIN."
    reponse: faux
    explication: "Un rôle n'est qu'une autorité dont le nom commence par `ROLE_`."
    phrase: "Mélanger rôles et autorités sans règle : on ne sait plus ce qui ouvre quoi."
  - affirmation: "Une autorité exprime un droit précis, plus fin qu'un rôle."
    reponse: vrai
    explication: "Par exemple `READ_CHATS`."
    phrase: "Droit précis, plus fin qu'un rôle."
---

## Définition

Une **autorité** est un **droit précis** accordé à un utilisateur, comme `READ_CHATS`. Un rôle est un cas particulier : une autorité préfixée par `ROLE_`.

## Analogie

Une clé de salle précise, plutôt qu'un badge « personnel » qui ouvre tout un étage.

## En Java

```java
http.authorizeHttpRequests(a -> a
    .requestMatchers(HttpMethod.DELETE, "/chats/**").hasAuthority("DELETE_CHATS"));
```

## Pièges courants

- Mélanger rôles et autorités sans règle : on ne sait plus ce qui ouvre quoi.
- Oublier que `hasRole("X")` cherche `ROLE_X`.

## À retenir

- Droit précis, plus fin qu'un rôle.
- Un rôle est une autorité préfixée.
