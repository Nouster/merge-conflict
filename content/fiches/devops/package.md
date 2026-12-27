---
mot: PACKAGE
titre: "Phase package"
niveau: 1
voir_aussi: [INSTALL, MVN, PLUGIN]
docs:
  - titre: "Apache Maven – Phase package"
    url: https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
defis:
  - affirmation: "`mvn package` lance les tests avant d'assembler."
    reponse: vrai
    explication: "Les tests ont lieu juste avant."
    phrase: "Produit l'archive."
  - affirmation: "`mvn package` copie le JAR dans le dépôt local `~/.m2`."
    reponse: faux
    explication: "Sauter les tests emballe un produit non vérifié."
    phrase: "`package` ne copie rien dans le dépôt local : c'est `install`."
---

## Définition

La phase **package** de Maven assemble le code compilé en JAR ou WAR. Les tests ont lieu juste avant.

## Analogie

Mettre le produit dans sa boîte.

## En pratique

```bash
mvn package   # target/app-1.0.jar
```

## Pièges courants

- `package` ne copie rien dans le dépôt local : c'est `install`.
- Sauter les tests emballe un produit non vérifié.

## À retenir

- Produit l'archive.
- Après les tests.
