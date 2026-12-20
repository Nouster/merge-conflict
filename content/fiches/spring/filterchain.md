---
mot: FILTERCHAIN
titre: FilterChain
niveau: 2
voir_aussi: [ENDPOINT, ROLE, PROXY]
docs:
  - titre: Spring Security – Architecture
    url: https://docs.spring.io/spring-security/reference/servlet/architecture.html
defis:
  - affirmation: "Une requête atteint le contrôleur avant de passer par les filtres de sécurité."
    reponse: faux
    explication: "Elle traverse d'abord la chaîne de filtres."
    phrase: "Confondre l'ordre des règles : la première qui correspond l'emporte."
  - affirmation: "`SecurityFilterChain` décrit quelles routes sont protégées et comment."
    reponse: vrai
    explication: "C'est le bean de configuration de la sécurité web."
    phrase: "Des filtres dans un ordre précis."
---

## Définition

La **chaîne de filtres** est **la suite de contrôles que traverse chaque requête** avant le contrôleur : authentification, autorisation, protection CSRF. Un bean `SecurityFilterChain` la règle.

## Analogie

Les contrôles successifs d'un aéroport : enregistrement, sûreté, embarquement.

## En Java

```java
@Bean
SecurityFilterChain chaine(HttpSecurity http) throws Exception {
    return http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).build();
}
```

## Pièges courants

- Confondre l'ordre des règles : la première qui correspond l'emporte.
- Oublier `anyRequest()` à la fin : des routes restent sans règle.

## À retenir

- Des filtres dans un ordre précis.
- La première règle qui correspond s'applique.
