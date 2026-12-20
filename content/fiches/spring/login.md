---
mot: LOGIN
titre: Login
niveau: 2
voir_aussi: [PRINCIPAL, SESSION, TOKEN]
docs:
  - titre: Spring Security – Form Login
    url: https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/form.html
defis:
  - affirmation: "Spring Security n'affiche une page de connexion que si on en écrit une."
    reponse: faux
    explication: "Il en génère une par défaut."
    phrase: "Laisser la page par défaut en production : elle n'est pas à l'image du produit."
  - affirmation: "Par défaut, Spring Security protège toutes les routes dès qu'il est présent."
    reponse: vrai
    explication: "Il redirige vers la page de connexion."
    phrase: "Identité prouvée par identifiant et mot de passe."
---

## Définition

Le **login** est l'**étape où l'utilisateur prouve son identité** avec un identifiant et un mot de passe. Spring Security fournit une page par défaut, qu'on remplace par la sienne.

## Analogie

L'accueil d'un immeuble : on donne son nom et un justificatif pour recevoir un badge.

## En Java

```java
http.formLogin(f -> f
    .loginPage("/connexion")        // page personnalisée
    .permitAll());
```

## Pièges courants

- Laisser la page par défaut en production : elle n'est pas à l'image du produit.
- Oublier `permitAll()` sur la page : elle redirige vers elle-même sans fin.

## À retenir

- Identité prouvée par identifiant et mot de passe.
- Page par défaut fournie, remplaçable.
