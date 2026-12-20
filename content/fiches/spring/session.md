---
mot: SESSION
titre: Session
niveau: 2
voir_aussi: [PRINCIPAL, STATELESS, TOKEN]
docs:
  - titre: Spring Security – Session Management
    url: https://docs.spring.io/spring-security/reference/servlet/authentication/session-management.html
defis:
  - affirmation: "Une session est conservée dans le navigateur, le serveur n'en garde rien."
    reponse: faux
    explication: "L'état est gardé côté serveur ; le navigateur n'a qu'un cookie."
    phrase: "En garder beaucoup en mémoire : la consommation grimpe avec les utilisateurs."
  - affirmation: "Avec une session, le serveur reconnaît l'utilisateur grâce à un cookie."
    reponse: vrai
    explication: "Il fait le lien avec l'état gardé."
    phrase: "État gardé côté serveur."
---

## Définition

Une **session** est une **mémoire côté serveur** qui retient l'utilisateur connecté entre deux requêtes. Un cookie renvoyé à chaque appel permet de la retrouver.

## Analogie

Un vestiaire : on laisse son manteau, on garde un ticket ; le manteau reste dans la salle.

## En pratique

```properties
# durée de vie d'une session inactive
server.servlet.session.timeout=30m
```

## Pièges courants

- En garder beaucoup en mémoire : la consommation grimpe avec les utilisateurs.
- Oublier qu'elle lie un utilisateur à un serveur : plusieurs serveurs doivent la partager.

## À retenir

- État gardé côté serveur.
- Le navigateur ne garde qu'un cookie.
