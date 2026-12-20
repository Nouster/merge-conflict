---
mot: ORDRE
titre: Ordre des sources
niveau: 3
voir_aussi: [RELAXED, SOURCE, ENVIRONNEMENT]
docs:
  - titre: Spring Boot – Externalized Configuration
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "`application.properties` l'emporte sur une variable d'environnement."
    reponse: faux
    explication: "La variable d'environnement a la priorité."
    phrase: "Régler un port dans le fichier et s'étonner qu'une variable d'environnement le change."
  - affirmation: "Un argument de ligne de commande l'emporte sur `application.properties`."
    reponse: vrai
    explication: "Il est plus prioritaire."
    phrase: "La ligne de commande passe en premier."
---

## Définition

L'**ordre des sources** de configuration décide **quelle valeur gagne** quand une clé apparaît à plusieurs endroits : la ligne de commande passe devant les variables d'environnement, elles-mêmes devant `application.properties`.

## Analogie

Une consigne écrite et une consigne criée : en cas de contradiction, on suit la plus récente et la plus directe.

## En pratique

```bash
# valeur du fichier : 8080, écrasée par la ligne de commande
java -jar app.jar --server.port=9090
```

## Pièges courants

- Régler un port dans le fichier et s'étonner qu'une variable d'environnement le change.
- Oublier qu'un profil actif ajoute une couche prioritaire.

## À retenir

- La ligne de commande passe en premier.
- Les valeurs du fichier sont les plus faibles.
