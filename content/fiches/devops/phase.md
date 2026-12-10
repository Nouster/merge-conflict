---
mot: PHASE
titre: Phase Maven
niveau: 1
voir_aussi: [INSTALL, PLUGIN, BUILD]
docs:
  - titre: Maven – Introduction to the Build Lifecycle
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "`mvn package` saute les tests."
    reponse: faux
    explication: "Il lance toutes les phases d'avant, tests compris."
    phrase: "Lancer une phase exécute toutes celles d'avant."
  - affirmation: "`validate`, `compile`, `test`, `package`, `verify`, `install`, `deploy` se suivent dans cet ordre."
    reponse: vrai
    explication: "Ce sont les phases principales."
    phrase: "`validate`, `compile`, `test`, `package`, `verify`, `install`, `deploy` se suivent dans cet ordre."
---

## Définition

Une **phase** est une étape du **cycle de vie** Maven. Lancer une phase exécute **toutes celles d'avant** : `mvn package` compile, teste, puis empaquette.

## Analogie

Les étages d'un immeuble : pour monter au 4e, on passe par les trois premiers.

## En pratique

```bash
mvn test       # validate → compile → test
mvn package    # … → test → package
```

## Pièges courants

- Croire qu'une phase tourne seule, sans celles d'avant.
- Ajouter `-DskipTests` partout pour aller plus vite, et livrer sans tests.

## À retenir

- Lancer une phase exécute toutes celles d'avant.
- `validate`, `compile`, `test`, `package`, `verify`, `install`, `deploy` se suivent dans cet ordre.
