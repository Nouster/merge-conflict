---
mot: SETUPJAVA
titre: setup-java
niveau: 1
voir_aussi: [USES, MATRICE, CACHE]
docs:
  - titre: GitHub – actions/setup-java
    url: https://github.com/actions/setup-java
defis:
  - affirmation: "Les machines GitHub ont toujours la bonne version de Java déjà installée."
    reponse: faux
    explication: "On la choisit avec setup-java."
    phrase: "Compter sur le Java déjà présent : sa version change sans prévenir."
  - affirmation: "`cache: maven` garde les dépendances d'un lancement à l'autre."
    reponse: vrai
    explication: "Le build suivant va plus vite."
    phrase: "`cache: maven` garde les dépendances d'un lancement à l'autre."
---

## Définition

`actions/setup-java` est l'action officielle qui **installe un JDK** sur la machine du job : on choisit la version (`java-version`) et la distribution (`temurin`, `zulu`…).

## Analogie

Poser la bonne boîte à outils sur l'établi avant de commencer.

## En pratique

```yaml
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-java@v4
    with:
      distribution: temurin
      java-version: '21'
      cache: maven
  - run: mvn -B verify
```

## Pièges courants

- Compter sur le Java déjà présent : sa version change sans prévenir.
- Écrire `java-version: 21.0` sans guillemets : YAML le lit comme un nombre.

## À retenir

- setup-java choisit la version et la distribution du JDK.
- `cache: maven` garde les dépendances d'un lancement à l'autre.
