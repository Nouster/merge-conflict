---
mot: PRINCIPAL
titre: Principal
niveau: 2
voir_aussi: [SESSION, TOKEN, ROLE]
docs:
  - titre: Spring Security – Authentication
    url: https://docs.spring.io/spring-security/reference/servlet/authentication/index.html
defis:
  - affirmation: "Le principal est le mot de passe de l'utilisateur."
    reponse: faux
    explication: "C'est l'identité de l'utilisateur connecté."
    phrase: "Le confondre avec le mot de passe : il ne contient jamais ce secret."
  - affirmation: "Un contrôleur peut recevoir le `Principal` de l'appel en paramètre."
    reponse: vrai
    explication: "Il donne l'utilisateur courant."
    phrase: "L'utilisateur courant."
---

## Définition

Le **principal** est **l'utilisateur actuellement authentifié**, accessible depuis la requête. Il sert à savoir qui fait l'appel : nom de connexion, droits.

## Analogie

Le badge qu'on porte au cou dans un bâtiment : on sait qui est entré.

## En Java

```java
@GetMapping("/moi")
String moi(Principal principal) {
    return principal.getName();       // l'identifiant de connexion
}
```

## Pièges courants

- Le confondre avec le mot de passe : il ne contient jamais ce secret.
- Le lire hors d'une requête authentifiée : il vaut `null`.

## À retenir

- L'utilisateur courant.
- `getName()` donne son identifiant.
