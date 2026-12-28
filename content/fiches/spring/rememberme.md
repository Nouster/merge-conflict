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
    phrase: "Croire qu'on ne se reconnectera plus : le cookie finit par expirer."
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

- Croire qu'on ne se reconnectera plus : le cookie finit par expirer.
- Le confondre avec la session : il sert à en rouvrir une quand elle est finie.

## À retenir

- Cookie durable
- Distinct d'une session courte
