---
mot: MARKER
titre: "Marker (SLF4J)"
niveau: 3
voir_aussi: ["DEFER", "REMOVE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Un Marker permet de filtrer des messages de log sans changer leur niveau."
    reponse: vrai
    explication: "Il ajoute une étiquette au message."
    phrase: "Classe les logs"
  - affirmation: "Un Marker remplace le niveau de log, comme WARN."
    reponse: faux
    explication: "Le niveau et l'étiquette sont distincts."
    phrase: "Le confondre avec le niveau : il ajoute une étiquette, sans changer la gravité."
---

## Définition

Étiquette **attachée à un message de log** pour le classer ou le filtrer.

## Analogie

Comme un post-it de couleur sur un dossier pour le retrouver vite.

## En Java

```java
private static final Logger LOG = LoggerFactory.getLogger(App.class);
void demo() {
    Marker audit = MarkerFactory.getMarker("AUDIT");
    LOG.info(audit, "commande créée"); // log marqué AUDIT
}
```

## Pièges courants

- Le confondre avec le niveau : il ajoute une étiquette, sans changer la gravité.
- Le poser sans filtre dans la configuration : il ne change rien aux logs.

## À retenir

- Classe les logs
- Filtrable dans la configuration
