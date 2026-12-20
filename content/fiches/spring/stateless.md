---
mot: STATELESS
titre: Stateless
niveau: 2
voir_aussi: [SESSION, TOKEN, REST]
docs:
  - titre: Spring Security – Session Management
    url: https://docs.spring.io/spring-security/reference/servlet/authentication/session-management.html
defis:
  - affirmation: "Une API stateless garde la session de l'utilisateur dans la mémoire du serveur."
    reponse: faux
    explication: "Elle n'en garde aucune : tout vient dans chaque requête."
    phrase: "Croire qu'on perd l'authentification : elle se refait à chaque appel, avec le jeton."
  - affirmation: "Avec un jeton, n'importe quel serveur du groupe peut répondre à une requête."
    reponse: vrai
    explication: "Aucun état local n'est nécessaire."
    phrase: "Aucun état entre deux appels."
---

## Définition

Un serveur **stateless** **ne retient rien d'un appel à l'autre** : chaque requête porte tout ce qu'il faut (le jeton, par exemple). On n'a pas besoin de partager de session entre serveurs.

## Analogie

Un guichet qui ne se souvient de personne : chacun présente ses papiers à chaque passage.

## En Java

```java
http.sessionManagement(s -> s
    .sessionCreationPolicy(SessionCreationPolicy.STATELESS));   // aucune session créée
```

## Pièges courants

- Croire qu'on perd l'authentification : elle se refait à chaque appel, avec le jeton.
- Garder malgré tout un état dans un champ du serveur : on casse le principe.

## À retenir

- Aucun état entre deux appels.
- Facile à répartir sur plusieurs serveurs.
