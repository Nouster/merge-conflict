---
mot: LOGGER
titre: "Logger"
niveau: 2
voir_aussi: [EXCEPTION, CONFIG]
docs:
  - titre: "SLF4J"
    url: https://www.slf4j.org/
defis:
  - affirmation: "Un logger n'écrit que les erreurs, les autres niveaux sont toujours ignorés."
    reponse: faux
    explication: "Le niveau configuré fixe le seuil : tout ce qui est au-dessus est écrit, les messages plus fins sont filtrés."
    phrase: "Concaténer des données sensibles dans un message les écrit dans le journal."
  - affirmation: "Un logger en DEBUG en production peut noyer les messages utiles."
    reponse: vrai
    explication: "Trop de messages rendent les lignes importantes difficiles à repérer et coûtent cher en stockage."
    phrase: "Un logger en DEBUG en production peut noyer les messages utiles."
---

## Définition

Un **logger** écrit des messages avec un niveau (DEBUG, INFO, WARN, ERROR) : on filtre le bruit sans toucher au code.

## Analogie

Le journal de bord d'un bateau : chaque événement est noté avec son heure et son importance.

## En pratique

```text
private static final org.slf4j.Logger journal = org.slf4j.LoggerFactory.getLogger(Commande.class);
journal.info("Commande {} validée", id);
```

## Pièges courants

- Un logger en DEBUG en production peut noyer les messages utiles.
- Concaténer des données sensibles dans un message les écrit dans le journal.

## À retenir

- Logger = messages horodatés, filtrés par niveau.
- SLF4J laisse choisir l'implémentation derrière l'API.
