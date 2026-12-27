---
mot: SCOPES
titre: "Scopes (OAuth2)"
niveau: 2
voir_aussi: ["OAUTH", "EXPIRY"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Un jeton ne donne accès qu'aux périmètres accordés."
    reponse: vrai
    explication: "Les scopes limitent les actions autorisées par le jeton."
    phrase: "Le jeton ne couvre que les scopes accordés."
  - affirmation: "Un scope donne automatiquement tous les droits de l'utilisateur."
    reponse: faux
    explication: "Il limite l'accès à ce qui a été accordé."
    phrase: "Un scope n'est pas une règle de sécurité complète à lui seul."
---

## Définition

Périmètres d'**accès** demandés au serveur d'autorisation, comme `read` ou `openid`, qui limitent ce que le jeton permet.

## Analogie

Comme un pass qui n'ouvre que certaines portes du bâtiment.

## En pratique

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          api:
            scope: read,write # périmètres demandés au serveur
```

## Pièges courants

- Un scope n'est pas une règle de sécurité complète à lui seul.
- Demander trop de scopes inquiète l'utilisateur au consentement.

## À retenir

- Le jeton ne couvre que les scopes accordés.
- openid signale une demande d'identité.
