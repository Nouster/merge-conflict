---
mot: PROPERTIES
titre: application.properties
niveau: 1
voir_aussi: [YAML, VALUE, PROFIL]
docs:
  - titre: Spring Boot – Externalized Configuration
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Le fichier `application.properties` se place à la racine du dépôt, hors de `src`."
    reponse: faux
    explication: "Il se range dans `src/main/resources`."
    phrase: "Le ranger hors de `src/main/resources` : Boot ne le trouve pas."
  - affirmation: "Une clé comme `server.port=8081` s'écrit sur une ligne."
    reponse: vrai
    explication: "Format plat : une clé, un signe égal, une valeur."
    phrase: "Une ligne = un réglage `clé=valeur`."
---

## Définition

Le fichier **`application.properties`** contient les **réglages de l'application** sous forme de lignes `clé=valeur` : port, base de données, niveau de logs.

## Analogie

Le tableau de bord d'une voiture : un bouton par réglage, sans toucher au moteur.

## En pratique

```properties
server.port=8081
spring.application.name=demo
logging.level.root=INFO
```

## Pièges courants

- Le ranger hors de `src/main/resources` : Boot ne le trouve pas.
- Mettre des espaces ou des guillemets autour de la valeur : ils font partie de la valeur.

## À retenir

- Une ligne = un réglage `clé=valeur`.
- Il se range dans `src/main/resources`.
