---
mot: SRC
titre: "src"
niveau: 1
voir_aussi: ["TARGET", "PACKAGE"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Par convention Maven range le code de production et les tests dans src."
    reponse: vrai
    explication: "src/main et src/test séparent les deux."
    phrase: "src contient le code source"
  - affirmation: "Les fichiers compilés sont rangés dans src."
    reponse: faux
    explication: "Les fichiers compilés vont dans target."
    phrase: "Y chercher les classes compilées : elles sont dans `target`."
---

## Définition

Dossier qui contient le **code source** d'un projet. Maven y distingue le code principal et les tests.

## Analogie

Comme le dossier des plans d'un architecte, séparé des documents d'archive.

## En pratique

```text
src/main/java/com/exemple/Demo.java
src/test/java/com/exemple/DemoTest.java
```

## Pièges courants

- Y chercher les classes compilées : elles sont dans `target`.
- Mettre les tests avec le code : ils vont dans `src/test/java`.

## À retenir

- src contient le code source
- Les tests ont leur dossier
