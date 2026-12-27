---
mot: LOGOUT
titre: "Déconnexion (logout)"
niveau: 2
voir_aussi: ["REMEMBERME", "JWT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Le logout invalide la session côté serveur."
    reponse: vrai
    explication: "Il met fin à la session de l'utilisateur."
    phrase: "Fin volontaire de session"
  - affirmation: "Le logout supprime le compte utilisateur."
    reponse: faux
    explication: "Il ne touche qu'à la session, pas au compte."
    phrase: "Un logout supprime le compte de l'utilisateur."
---

## Définition

Le **logout** termine explicitement la session de l'utilisateur et invalide ses droits côté serveur.

## Analogie

Comme rendre sa clé de chambre à la réception, au lieu d'attendre que l'accès expire.

## En Java

```java
@Configuration
public class Securite {
    // déconnexion explicite, invalide la session
    public void configurer(HttpSecurity http) throws Exception {
        http.logout(l -> l.logoutUrl("/logout"));
    }
}
```

## Pièges courants

- Un logout supprime le compte de l'utilisateur.
- Le logout est inutile si la session expire seule.

## À retenir

- Fin volontaire de session
- Différent de l'expiration
