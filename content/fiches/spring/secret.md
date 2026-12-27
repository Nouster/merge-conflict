---
mot: SECRET
titre: "Secret"
niveau: 1
voir_aussi: ["KEY", "PLACEHOLDER"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Un secret doit venir de l'environnement ou d'un coffre, pas du dépôt."
    reponse: vrai
    explication: "Cela évite qu'il fuite dans l'historique Git."
    phrase: "Fourni par l'environnement ou un coffre"
  - affirmation: "Spring chiffre automatiquement les mots de passe du YAML."
    reponse: faux
    explication: "Il faut le faire soi-même ou via un coffre."
    phrase: "Mettre le mot de passe dans application.yml est sans risque si le dépôt est privé."
---

## Définition

Donnée **confidentielle** (mot de passe, clé d'API) qu'on ne place jamais en clair dans le code ou dans Git.

## Analogie

Comme la clé de chez soi : on ne la laisse pas sous le paillasson.

## En pratique

```yaml
spring:
  datasource:
    password: ${DB_PASSWORD} # lu dans l'environnement
```

## Pièges courants

- Mettre le mot de passe dans application.yml est sans risque si le dépôt est privé.
- Spring chiffre tout seul les secrets du YAML.

## À retenir

- Fourni par l'environnement ou un coffre
- Jamais committé
