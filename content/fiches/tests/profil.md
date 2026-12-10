---
mot: PROFIL
titre: Profil Spring de test
niveau: 3
voir_aussi: [TEST, EMBARQUEE, CONTAINERS]
docs:
  - titre: Spring Boot – Profiles
    url: https://docs.spring.io/spring-boot/reference/features/profiles.html
defis:
  - affirmation: "Un profil de test modifie le code de l'application."
    reponse: faux
    explication: "Il change seulement sa configuration."
    phrase: "Un profil change la configuration, pas le code."
  - affirmation: "Le fichier `application-test.yml` n'est lu que si le profil `test` est actif."
    reponse: vrai
    explication: "Avec `@ActiveProfiles(\"test\")`."
    phrase: "`application-test.yml` n'est lu que si le profil `test` est actif."
---

## Définition

Un **profil** Spring est un **jeu de réglages** choisi au démarrage : `dev`, `test`, `prod`. En test, on active le profil `test` pour pointer vers une base de test, couper les e-mails réels ou raccourcir des délais.

## Analogie

Le mode avion du téléphone : même appareil, autres réglages.

## En pratique

```yaml
# src/test/resources/application-test.yml (lu avec @ActiveProfiles("test"))
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/boutique_test
mail:
  envoi-reel: false
```

## Pièges courants

- Mettre des secrets de production dans le profil de test.
- Multiplier les profils au point de ne plus savoir lequel est actif.

## À retenir

- Un profil change la configuration, pas le code.
- `application-test.yml` n'est lu que si le profil `test` est actif.
