---
mot: MVN
titre: "Commande mvn"
niveau: 1
voir_aussi: [NOTES, POM, UNIT]
docs:
  - titre: "Apache Maven – Commande mvn"
    url: https://maven.apache.org/run.html
defis:
  - affirmation: "En CI, `-B` évite les invites et allège les logs."
    reponse: vrai
    explication: "On lui donne des phases ou des objectifs."
    phrase: "Lance Maven."
  - affirmation: "La version de `mvn` est la même sur toutes les machines."
    reponse: faux
    explication: "En CI, oublier `-B` noie les logs."
    phrase: "`mvn` local peut différer d'une machine à l'autre : le wrapper fixe la version."
---

## Définition

**mvn** est la commande de Maven. On lui donne des phases ou des objectifs.

## Analogie

La télécommande du build.

## En pratique

```bash
mvn -B clean verify   # -B : sans interaction
```

## Pièges courants

- `mvn` local peut différer d'une machine à l'autre : le wrapper fixe la version.
- En CI, oublier `-B` noie les logs.

## À retenir

- Lance Maven.
- Préférer `./mvnw`.
