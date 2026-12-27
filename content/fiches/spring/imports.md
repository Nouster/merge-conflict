---
mot: IMPORTS
titre: "import"
niveau: 3
voir_aussi: ["MARKER", "REDUCE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "java.lang est importé automatiquement en Java."
    reponse: vrai
    explication: "Ses classes, comme String, sont disponibles sans import."
    phrase: "Un import par classe externe"
  - affirmation: "Il faut importer String en Java."
    reponse: faux
    explication: "java.lang est implicite."
    phrase: "L'import copie le code de la classe"
---

## Définition

Déclarations en tête de fichier Java qui rendent des **classes d'autres paquets** utilisables sans nom complet.

## Analogie

Comme un carnet d'adresses ouvert au début d'une réunion.

## En Java

```java
import java.util.List;
import java.util.ArrayList;

class Demo { List<String> l = new ArrayList<>(); }
```

## Pièges courants

- L'import copie le code de la classe
- java.lang doit être importé à la main

## À retenir

- Un import par classe externe
- java.lang est automatique
