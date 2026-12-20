---
mot: ENVIRONNEMENT
titre: Environnement
niveau: 1
voir_aussi: [PROFIL, VALUE, PROPERTIES]
docs:
  - titre: Spring Boot – Externalized Configuration
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Une variable d'environnement ne peut pas remplacer une clé du fichier de config."
    reponse: faux
    explication: "Elle l'emporte sur le fichier."
    phrase: "Écrire un mot de passe dans le dépôt : on passe par une variable d'environnement."
  - affirmation: "`SERVER_PORT=9090` change le port sans toucher au fichier."
    reponse: vrai
    explication: "L'environnement prime sur `application.properties`."
    phrase: "Les variables priment sur les fichiers."
---

## Définition

L'**environnement** est le **contexte d'exécution** (poste, serveur de test, production) avec ses variables. Boot lit ces variables et elles **priment sur les fichiers** de configuration.

## Analogie

Le climat d'un lieu : le même vêtement, mais pas le même usage selon l'endroit.

## En pratique

```bash
SERVER_PORT=9090 java -jar app.jar   # prend le pas sur server.port du fichier
```

## Pièges courants

- Écrire un mot de passe dans le dépôt : on passe par une variable d'environnement.
- Oublier qu'elle prime : un réglage du fichier semble ignoré.

## À retenir

- Les variables priment sur les fichiers.
- Parfait pour les secrets.
