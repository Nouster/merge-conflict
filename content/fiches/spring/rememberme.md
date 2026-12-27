---
mot: REMEMBERME
titre: "Se souvenir de moi (remember-me)"
niveau: 2
voir_aussi: ["JWT", "LOGOUT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Un cookie remember-me survit à la fermeture du navigateur."
    reponse: vrai
    explication: "Il est conservé plus longtemps qu'une session."
    phrase: "Cookie durable"
  - affirmation: "Remember-me disparaît dès la fermeture du navigateur."
    reponse: faux
    explication: "C'est justement son rôle de persister."
    phrase: "Remember-me supprime pour toujours le besoin de mot de passe."
---

## Définition

**Remember-me** garde l'utilisateur connecté entre les sessions grâce à un cookie durable, même après fermeture du navigateur.

## Analogie

Comme une carte de fidélité gardée dans le portefeuille, sans se réinscrire à chaque achat.

## En Java

```java
public class Securite {
    public void configurer(HttpSecurity http) throws Exception {
        http.rememberMe(r -> r.tokenValiditySeconds(1209600)); // cookie valable 14 jours
    }
}
```

## Pièges courants

- Remember-me supprime pour toujours le besoin de mot de passe.
- Remember-me est la même chose qu'une session.

## À retenir

- Cookie durable
- Distinct d'une session courte
