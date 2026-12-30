---
mot: CSRF
titre: "CSRF"
niveau: 2
voir_aussi: ["PERMITALL", "DELETE"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "Spring Security active la protection CSRF par défaut."
    reponse: vrai
    explication: "Elle reste active sauf si elle est désactivée explicitement."
    phrase: "CSRF exploite les cookies de session du navigateur"
  - affirmation: "CSRF vole le mot de passe de l'utilisateur."
    reponse: faux
    explication: "Il détourne la session, sans voler de mot de passe."
    phrase: "Confondre CSRF et XSS : la première abuse de la session, la seconde injecte un script."
---

## Définition

Attaque où un site tiers fait exécuter une action à un utilisateur **déjà connecté**, grâce à ses cookies. Spring Security la bloque avec un **jeton** anti-CSRF.

## Analogie

Quelqu'un glisse un bon de commande signé dans votre courrier, à votre insu.

## En Java

```java
@Bean
SecurityFilterChain chaine(HttpSecurity http) throws Exception {
    return http.build(); // protection CSRF active par défaut
}
```

## Pièges courants

- Confondre CSRF et XSS : la première abuse de la session, la seconde injecte un script.
- Modifier des données avec un `GET` : la protection CSRF ne le couvre pas.

## À retenir

- CSRF exploite les cookies de session du navigateur
- Un jeton anti-CSRF protège les requêtes qui modifient des données
