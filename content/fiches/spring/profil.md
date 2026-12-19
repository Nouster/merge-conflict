---
mot: PROFIL
titre: Profil
niveau: 1
voir_aussi: [ENVIRONNEMENT, YAML, PROPERTIES]
docs:
  - titre: Spring Boot – Profiles
    url: https://docs.spring.io/spring-boot/reference/features/profiles.html
defis:
  - affirmation: "Un profil s'active tout seul selon le système d'exploitation."
    reponse: faux
    explication: "Il s'active par réglage explicite."
    phrase: "Croire qu'un seul profil peut être actif : on peut en combiner plusieurs."
  - affirmation: "`application-prod.properties` ne s'applique que si le profil `prod` est actif."
    reponse: vrai
    explication: "Les réglages sont chargés selon le profil."
    phrase: "Un nom, des réglages, un moment d'usage."
---

## Définition

Un **profil** est un **jeu de réglages nommé** (`dev`, `test`, `prod`) que l'on active selon l'endroit où tourne l'application. Un fichier `application-prod.properties` n'est lu qu'avec le profil `prod`.

## Analogie

Les tenues d'un employé : la même personne, un autre costume selon l'événement.

## En pratique

```properties
spring.profiles.active=prod
```

## Pièges courants

- Croire qu'un seul profil peut être actif : on peut en combiner plusieurs.
- Mettre un mot de passe de production dans le fichier du dépôt : on passe par l'environnement.

## À retenir

- Un nom, des réglages, un moment d'usage.
- `spring.profiles.active` choisit.
