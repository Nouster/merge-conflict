---
mot: EXPIRATION
titre: Expiration de session
niveau: 2
voir_aussi: [INACTIVITE, JETON, REFRESH]
docs:
  - titre: OWASP – Session Management Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
defis:
  - affirmation: "Une session sans date de fin est plus pratique et sans risque."
    reponse: faux
    explication: "Un cookie volé resterait valable pour toujours."
    phrase: "Sans expiration, un cookie volé resterait valable pour toujours."
  - affirmation: "La durée d'une session dépend du risque de l'appli."
    reponse: vrai
    explication: "Courte pour une banque."
    phrase: "Sa durée dépend du risque de l'appli."
---

## Définition

L'**expiration** fixe la **durée de vie maximale** d'une session ou d'un jeton. Passé ce délai, il faut se reconnecter. Elle limite la durée pendant laquelle un cookie volé reste utile. Elle doit être vérifiée **côté serveur**, pas seulement dans le cookie.

## Analogie

Un ticket de parking valable deux heures, quoi qu'il arrive.

## En pratique

```yaml
# application.yml (Spring Boot)
server:
  servlet:
    session:
      timeout: 30m
```

## Pièges courants

- Ne fixer l'expiration que dans le cookie, sans contrôle côté serveur.
- Choisir une durée d'un an pour une appli bancaire.

## À retenir

- Sans expiration, un cookie volé resterait valable pour toujours.
- Sa durée dépend du risque de l'appli.
