---
mot: FAILSAFE
titre: "Fail-safe (repli sûr)"
niveau: 2
voir_aussi: ["DENY", "TIMEOUT"]
docs:
  - titre: "Spring Security – Authorize HttpServletRequests"
    url: https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html
defis:
  - affirmation: "Si le contrôle des droits tombe en panne, une conception sûre bloque la requête."
    reponse: vrai
    explication: "L'état sûr est ici le refus."
    phrase: "En cas de doute, refuser plutôt qu'autoriser."
  - affirmation: "Un fallback et un fail-safe désignent la même chose."
    reponse: faux
    explication: "Le premier garde le service utile, le second évite le danger."
    phrase: "Confondre avec un fallback, qui renvoie une réponse dégradée pour continuer à servir."
---

## Définition

Principe où une panne laisse le système dans un **état sûr**, par exemple en refusant un accès, plutôt que dans un état dangereux.

## Analogie

Comme un ascenseur qui se bloque en position sûre au lieu de tomber.

## En Java

```java
boolean autorise(long id) {
    try {
        return droits.verifie(id);
    } catch (RuntimeException e) {
        return false; // service en panne : on refuse
    }
}
```

## Pièges courants

- Confondre avec un fallback, qui renvoie une réponse dégradée pour continuer à servir.
- Attraper l'erreur et autoriser quand même : la panne ouvre la porte.

## À retenir

- La panne mène à un état sans danger.
- En cas de doute, refuser plutôt qu'autoriser.
