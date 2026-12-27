---
mot: PERMITALL
titre: "permitAll()"
niveau: 2
voir_aussi: ["CSRF", "PUBLIC"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "permitAll() laisse passer les requêtes sans authentification."
    reponse: vrai
    explication: "Elle s'applique même à un visiteur anonyme."
    phrase: "La première règle correspondante s'applique"
  - affirmation: "permitAll() exige toujours une connexion préalable."
    reponse: faux
    explication: "C'est authenticated() qui exige une connexion."
    phrase: "permitAll exige que l'utilisateur soit connecté"
---

## Définition

Règle Spring Security qui **autorise toutes les requêtes** sur une URL, sans exiger d'authentification. Elle se déclare dans `authorizeHttpRequests`.

## Analogie

Une porte sans badge : tout le monde peut entrer.

## En Java

```java
@Bean
SecurityFilterChain chaine(HttpSecurity http) throws Exception {
    return http.authorizeHttpRequests(a -> a
        .requestMatchers("/public/**").permitAll() // sans connexion
        .anyRequest().authenticated()).build();
}
```

## Pièges courants

- permitAll exige que l'utilisateur soit connecté
- permitAll remplace toutes les autres règles

## À retenir

- La première règle correspondante s'applique
- anyRequest().authenticated() protège le reste
