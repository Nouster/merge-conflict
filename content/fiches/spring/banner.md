---
mot: BANNER
titre: Bannière
niveau: 1
voir_aussi: [APPLICATION, PROPERTIES, LOGGER]
docs:
  - titre: Spring Boot – SpringApplication
    url: https://docs.spring.io/spring-boot/reference/features/spring-application.html
defis:
  - affirmation: "La bannière est une fenêtre qui s'ouvre au démarrage."
    reponse: faux
    explication: "C'est un dessin en texte dans la console."
    phrase: "La croire utile au fonctionnement : elle ne sert qu'à l'affichage."
  - affirmation: "On peut remplacer la bannière par un fichier `banner.txt`."
    reponse: vrai
    explication: "Boot l'affiche à la place du dessin par défaut."
    phrase: "Dessin texte au démarrage."
---

## Définition

La **bannière** est le **dessin en lettres** que Boot affiche dans la console à chaque lancement, avec la version utilisée. On peut la remplacer ou la couper.

## Analogie

Le logo qui s'affiche à l'allumage d'une console de jeu : joli, sans effet sur la partie.

## En pratique

```properties
# src/main/resources/application.properties
spring.main.banner-mode=off
```

## Pièges courants

- La croire utile au fonctionnement : elle ne sert qu'à l'affichage.
- Chercher du code pour la changer : un fichier `banner.txt` suffit.

## À retenir

- Dessin texte au démarrage.
- `banner.txt` pour la changer, `banner-mode=off` pour la couper.
