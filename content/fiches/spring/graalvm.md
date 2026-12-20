---
mot: GRAALVM
titre: GraalVM
niveau: 3
voir_aussi: [NATIVE, AOT, EMBARQUE]
docs:
  - titre: GraalVM – Native Image
    url: https://www.graalvm.org/latest/reference-manual/native-image/
defis:
  - affirmation: "GraalVM est un framework web concurrent de Spring."
    reponse: faux
    explication: "C'est une machine virtuelle et un compilateur."
    phrase: "Croire que tout code Java passe tel quel : réflexion et chargement dynamique demandent des indications."
  - affirmation: "`native-image` est un outil de GraalVM."
    reponse: vrai
    explication: "Il compile du bytecode en binaire."
    phrase: "VM et compilateur, outil `native-image`."
---

## Définition

**GraalVM** est une **machine virtuelle et un compilateur** : son outil `native-image` transforme une application Java en exécutable natif. Spring Boot 3 sait préparer ses applications pour lui.

## Analogie

Un traducteur qui transforme un texte en un livre déjà imprimé : plus de lecture à la volée.

## En pratique

```text
bytecode (.class)  --native-image-->  exécutable natif (sans JVM)
```

## Pièges courants

- Croire que tout code Java passe tel quel : réflexion et chargement dynamique demandent des indications.
- L'imposer partout : le gain ne vaut pas toujours le coût de build.

## À retenir

- VM et compilateur, outil `native-image`.
- Spring Boot 3 l'accompagne.
