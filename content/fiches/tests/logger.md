---
mot: LOGGER
titre: "Logger"
niveau: 1
voir_aussi: [LOG, PRINTLN, DEBUG]
docs:
  - titre: "Java SE – java.util.logging.Logger"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.logging/java/util/logging/Logger.html
defis:
  - affirmation: "Avec un logger, on peut choisir les niveaux affichés sans changer les appels."
    reponse: vrai
    explication: "C'est une question de configuration."
    phrase: "On choisit ensuite les niveaux affichés sans modifier les appels."
  - affirmation: "On peut écrire un mot de passe dans un message de journal."
    reponse: faux
    explication: "Les journaux sont lus et conservés."
    phrase: "Écrire des mots de passe ou des données personnelles dans les messages."
---

## Définition

Un **logger** est l'objet qui **écrit les messages du journal avec un niveau de gravité**. On choisit ensuite les niveaux affichés sans modifier les appels.

## Analogie

Le carnet de bord d'un navire : chaque événement est noté, les urgences en rouge.

## En Java

```java
import java.util.logging.Logger;

class Paiement {
    private static final Logger LOG = Logger.getLogger("paiement");

    void payer(int montant) {
        LOG.info("Paiement de " + montant); // message de niveau INFO
    }
}
```

## Pièges courants

- Écrire des mots de passe ou des données personnelles dans les messages.
- Laisser des `System.out.println` de débogage à la place du logger.

## À retenir

- Un logger classe les messages par niveau.
- Jamais de secret dans le journal.
