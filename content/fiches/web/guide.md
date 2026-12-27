---
mot: GUIDE
titre: "Guide"
niveau: 2
voir_aussi: [CONFIG, PROFILE]
docs:
  - titre: "Spring Guides"
    url: https://spring.io/guides
defis:
  - affirmation: "Un guide Spring est une API qui s'exécute sur le serveur."
    reponse: faux
    explication: "Un guide Spring est un tutoriel écrit, accompagné de son code d'exemple."
    phrase: "Copier un guide sans relire sa version de Spring Boot peut casser les dépendances."
  - affirmation: "Un guide montre un cas simple et ne remplace pas la documentation de référence."
    reponse: vrai
    explication: "Un tutoriel suit un seul chemin ; la référence détaille toutes les options."
    phrase: "Un guide montre un cas simple : il ne remplace pas une lecture de la documentation de référence."
---

## Définition

Un **guide** Spring est un tutoriel court qui construit une petite application complète autour d'un seul sujet, avec son code source.

## Analogie

Une recette illustrée : on suit les étapes dans l'ordre, et l'on obtient le plat.

## En pratique

```bash
git clone https://github.com/spring-guides/gs-rest-service.git
cd gs-rest-service/complete
```

## Pièges courants

- Un guide montre un cas simple : il ne remplace pas une lecture de la documentation de référence.
- Copier un guide sans relire sa version de Spring Boot peut casser les dépendances.

## À retenir

- Guide = tutoriel pas à pas avec code.
- Son code source est versionné sur GitHub.
