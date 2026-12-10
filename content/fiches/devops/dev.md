---
mot: DEV
titre: Environnement de développement
niveau: 1
voir_aussi: [PREPROD, PRODUCTION, RECETTE]
docs:
  - titre: Spring Boot – Profiles
    url: https://docs.spring.io/spring-boot/reference/features/profiles.html
defis:
  - affirmation: "Les données de l'environnement de dev doivent être sauvegardées avec soin."
    reponse: faux
    explication: "On le remet souvent à zéro."
    phrase: "On le remet souvent à zéro : rien n'y est précieux."
  - affirmation: "On peut tout y casser sans gêner les utilisateurs."
    reponse: vrai
    explication: "C'est fait pour essayer."
    phrase: "On peut tout y casser sans gêner les utilisateurs."
---

## Définition

L'environnement de **dev** est celui du **développeur** : son poste ou un serveur de test. On y code, on y essaie, on y casse des choses sans conséquence pour les utilisateurs.

## Analogie

Le brouillon d'une rédaction : on rature autant qu'on veut.

## En pratique

```bash
SPRING_PROFILES_ACTIVE=dev ./mvnw spring-boot:run
```

## Pièges courants

- Tester en dev avec une base très différente de celle de la prod.
- Y mettre de vraies données personnelles.

## À retenir

- On peut tout y casser sans gêner les utilisateurs.
- On le remet souvent à zéro : rien n'y est précieux.
