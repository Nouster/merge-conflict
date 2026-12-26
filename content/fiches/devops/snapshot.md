---
mot: SNAPSHOT
titre: "Version SNAPSHOT"
niveau: 1
voir_aussi: [TARGET, BINARY, GRADLE]
docs:
  - titre: "Apache Maven – Version SNAPSHOT"
    url: https://maven.apache.org/guides/getting-started/
defis:
  - affirmation: "Une version SNAPSHOT peut changer."
    reponse: vrai
    explication: "Elle n'est pas faite pour la prod."
    phrase: "Version en cours."
  - affirmation: "Une SNAPSHOT convient à la production."
    reponse: faux
    explication: "La livrer en production empêche de la reproduire."
    phrase: "Deux builds de la même SNAPSHOT peuvent différer."
---

## Définition

Une version **SNAPSHOT** de Maven est en développement et peut changer. Elle n'est pas faite pour la prod.

## Analogie

Une épreuve avant impression.

## En pratique

```xml
<version>1.3.0-SNAPSHOT</version>
```

## Pièges courants

- Deux builds de la même SNAPSHOT peuvent différer.
- La livrer en production empêche de la reproduire.

## À retenir

- Version en cours.
- À figer avant la release.
