---
mot: SPOTLESS
titre: Spotless
niveau: 3
voir_aussi: [FORMATAGE, STYLE, CHECKSTYLE]
docs:
  - titre: Spotless – Documentation
    url: https://github.com/diffplug/spotless
defis:
  - affirmation: "Spotless se contente de signaler les fichiers mal formatés."
    reponse: faux
    explication: "`apply` les reformate aussi."
    phrase: "`spotless:apply` reformate, `spotless:check` vérifie."
  - affirmation: "`spotless:check` peut faire échouer la CI si le format n'est pas respecté."
    reponse: vrai
    explication: "Le développeur lance `apply` en local."
    phrase: "`spotless:check` peut faire échouer la CI."
---

## Définition

**Spotless** est un plugin Maven et Gradle qui **applique** un format au code (`spotless:apply`) et **vérifie** qu'il est respecté (`spotless:check`). Il s'appuie sur des moteurs comme google-java-format ou Prettier.

## Analogie

Un repasseur automatique : il remet le pli, et il vérifie qu'aucune chemise n'est froissée.

## En pratique

```bash
# En local : reformater
mvn spotless:apply
# En CI : vérifier que tout est déjà au bon format
mvn spotless:check
```

## Pièges courants

- Oublier `apply` avant de pousser : la CI échoue pour des espaces.
- Changer de moteur de format en cours de projet sans tout reformater d'un coup.

## À retenir

- `spotless:apply` reformate, `spotless:check` vérifie.
- `spotless:check` peut faire échouer la CI.
