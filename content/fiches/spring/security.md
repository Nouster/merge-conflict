---
mot: SECURITY
titre: Spring Security
niveau: 2
voir_aussi: [ROLE, TOKEN, FILTERCHAIN]
docs:
  - titre: Spring Security – Reference
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Ajouter Spring Security laisse l'application ouverte tant qu'on n'a rien configuré."
    reponse: faux
    explication: "Tout est protégé par défaut."
    phrase: "Désactiver la sécurité « le temps des tests » et oublier de la remettre."
  - affirmation: "Spring Security gère l'authentification et l'autorisation."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Authentification puis autorisation."
---

## Définition

**Spring Security** est le **module de protection des accès** : il vérifie qui tu es (authentification) puis ce que tu as le droit de faire (autorisation). Dès qu'il est présent, tout est protégé par défaut.

## Analogie

Le service de sûreté d'un immeuble : il contrôle les identités et ouvre seulement les portes autorisées.

## En pratique

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>
```

## Pièges courants

- Désactiver la sécurité « le temps des tests » et oublier de la remettre.
- Écrire sa propre cryptographie au lieu de s'appuyer sur ce module.

## À retenir

- Authentification puis autorisation.
- Tout est protégé par défaut.
