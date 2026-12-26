---
mot: WRAPPER
titre: "Wrapper de build"
niveau: 1
voir_aussi: [POM, UNIT, BUNDLE]
docs:
  - titre: "Apache Maven – Wrapper de build"
    url: https://maven.apache.org/wrapper/
defis:
  - affirmation: "Le wrapper fixe la version de l'outil de build."
    reponse: vrai
    explication: "Le **wrapper** est un script du projet qui télécharge et lance la bonne version de Maven ou Gradle."
    phrase: "Version fixée par le projet."
  - affirmation: "Le wrapper est utile même si la CI ne l'appelle pas."
    reponse: faux
    explication: "Ne pas committer ses fichiers prive les autres de la bonne version."
    phrase: "Le wrapper ne sert à rien si la CI appelle l'outil installé sur la machine."
---

## Définition

Le **wrapper** est un script du projet qui télécharge et lance la bonne version de Maven ou Gradle.

## Analogie

La clé fournie avec la machine.

## En pratique

```bash
./mvnw -B verify
```

## Pièges courants

- Le wrapper ne sert à rien si la CI appelle l'outil installé sur la machine.
- Ne pas committer ses fichiers prive les autres de la bonne version.

## À retenir

- Version fixée par le projet.
- À committer.
