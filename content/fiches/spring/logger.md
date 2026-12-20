---
mot: LOGGER
titre: Logger
niveau: 1
voir_aussi: [DEVTOOLS, ACTUATOR, BANNER]
docs:
  - titre: Spring Boot – Logging
    url: https://docs.spring.io/spring-boot/reference/features/logging.html
defis:
  - affirmation: "`System.out.println` vaut un logger."
    reponse: faux
    explication: "Un logger filtre par niveau et horodate."
    phrase: "Écrire `System.out.println` : on perd niveau, horodatage et redirection."
  - affirmation: "Un logger écrit des messages avec un niveau comme `INFO` ou `ERROR`."
    reponse: vrai
    explication: "On filtre selon la gravité."
    phrase: "Un niveau par message."
---

## Définition

Un **logger** est l'**objet qui écrit les messages du programme**, chacun avec un niveau (`DEBUG`, `INFO`, `WARN`, `ERROR`). On règle le niveau sans changer le code.

## Analogie

Le journal de bord d'un navire : chaque entrée a une heure et une gravité.

## En Java

```java
private static final Logger log = LoggerFactory.getLogger(Facture.class);

void payer(long id) {
    log.info("Facture {} payée", id);   // `{}` reçoit la valeur
}
```

## Pièges courants

- Écrire `System.out.println` : on perd niveau, horodatage et redirection.
- Logger un mot de passe : il reste dans les fichiers.

## À retenir

- Un niveau par message.
- `{}` plutôt que la concaténation.
