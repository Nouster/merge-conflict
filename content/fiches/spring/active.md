---
mot: ACTIVE
titre: "Profil actif"
niveau: 1
voir_aussi: ["DEV", "PREFIX"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "spring.profiles.active accepte plusieurs profils séparés par des virgules."
    reponse: vrai
    explication: "Les noms sont listés avec une virgule."
    phrase: "Un profil actif charge son fichier de config."
  - affirmation: "Un profil est actif dès qu'il existe dans le projet."
    reponse: faux
    explication: "Il faut le déclarer, sinon il reste inactif."
    phrase: "Tous les profils existants sont actifs par défaut."
---

## Définition

Un profil **actif** est un profil dont les propriétés sont chargées au démarrage, par exemple `application-dev.properties`.

## Analogie

Comme les émissions d'une chaîne qu'on a cochées dans le guide TV.

## En pratique

```properties
# profils chargés au démarrage
spring.profiles.active=dev,local
```

## Pièges courants

- Tous les profils existants sont actifs par défaut.
- Un profil actif remplace tout le fichier application.properties.

## À retenir

- Un profil actif charge son fichier de config.
- Plusieurs profils peuvent être actifs à la fois.
