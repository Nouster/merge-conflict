---
mot: BUILD
titre: "Build"
niveau: 1
voir_aussi: ["GRADLE", "JAR"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Maven et Gradle sont deux outils qui automatisent le build d'un projet Java."
    reponse: vrai
    explication: "Ils compilent, testent et packagent le code."
    phrase: "Le build assemble le projet"
  - affirmation: "Un build ne produit aucun fichier exécutable."
    reponse: faux
    explication: "Un build produit un livrable, comme un jar."
    phrase: "Ignorer un test en échec : le build s'arrête, et le livrable n'est pas produit."
---

## Définition

Action de **compiler** et d'assembler un projet en livrable : tests, paquetage et vérifications.

## Analogie

Comme monter un meuble à partir de ses pièces détachées selon la notice.

## En pratique

```bash
mvn clean package # produit un livrable dans target
```

## Pièges courants

- Croire que le build se limite à compiler : il lance aussi les tests et fabrique le jar.
- Ignorer un test en échec : le build s'arrête, et le livrable n'est pas produit.

## À retenir

- Le build assemble le projet
- Maven et Gradle automatisent le build
