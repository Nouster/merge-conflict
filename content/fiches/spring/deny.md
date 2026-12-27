---
mot: DENY
titre: "Refus d'accès (denyAll)"
niveau: 2
voir_aussi: ["NULL", "PREAUTH"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Une règle denyAll bloque l'accès, quel que soit l'utilisateur."
    reponse: vrai
    explication: "Aucun utilisateur n'est autorisé par cette règle."
    phrase: "L'ordre des règles compte."
  - affirmation: "denyAll autorise tous les utilisateurs authentifiés."
    reponse: faux
    explication: "C'est authenticated qui autorise les connectés."
    phrase: "Une règle de refus placée après une règle permitAll n'a pas d'effet."
---

## Définition

Règle qui **refuse** l'accès à une ressource, quel que soit l'utilisateur. Elle s'oppose à `permitAll` ou `authenticated`.

## Analogie

Comme une porte condamnée, qui reste fermée même pour les personnes autorisées ailleurs.

## En Java

```java
http.authorizeHttpRequests(a -> a
    .anyRequest().denyAll()); // refus par défaut
```

## Pièges courants

- Une règle de refus placée après une règle permitAll n'a pas d'effet.
- Refuser n'empêche pas une route d'être appelée, elle la bloque.

## À retenir

- L'ordre des règles compte.
- Refuser par défaut est plus sûr.
