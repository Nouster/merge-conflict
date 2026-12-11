---
mot: PREAUTHORIZE
titre: "@PreAuthorize"
niveau: 2
voir_aussi: [HASROLE, PERMISSION, DETENTEUR]
docs:
  - titre: Spring Security – Method Security
    url: https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html
defis:
  - affirmation: "`@PreAuthorize` marche sans aucune configuration."
    reponse: faux
    explication: "Il faut activer la sécurité des méthodes."
    phrase: "Sans `@EnableMethodSecurity`, l'annotation est ignorée."
  - affirmation: "`@PreAuthorize` peut comparer le propriétaire d'une ressource à l'utilisateur connecté."
    reponse: vrai
    explication: "Avec une expression."
    phrase: "Elle peut comparer le propriétaire d'une ressource à l'utilisateur."
---

## Définition

**@PreAuthorize** est une annotation **Spring Security** qui évalue une règle **avant** d'appeler une méthode : un rôle, une permission, ou une expression qui compare des paramètres à l'utilisateur connecté. Elle n'agit que si `@EnableMethodSecurity` est présent ; sinon elle est **ignorée en silence**.

## Analogie

Le contrôle du billet à l'entrée de la salle, avant que le film commence.

## En pratique

```http
DELETE /factures/42 HTTP/1.1
Authorization: Bearer jeton-de-lea

HTTP/1.1 403 Forbidden
```

## Pièges courants

- Oublier `@EnableMethodSecurity` et croire les méthodes protégées.
- Mettre la règle sur une méthode privée ou appelée depuis la même classe : le proxy ne la voit pas.

## À retenir

- Sans `@EnableMethodSecurity`, l'annotation est ignorée.
- Elle peut comparer le propriétaire d'une ressource à l'utilisateur.
