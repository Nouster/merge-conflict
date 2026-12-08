---
mot: JACOCO
titre: JaCoCo
niveau: 3
voir_aussi: [COUVERTURE, SONAR, MUTATION]
docs:
  - titre: JaCoCo – Java Code Coverage Library
    url: https://www.jacoco.org/jacoco/
defis:
  - affirmation: "Pour JaCoCo, une ligne rouge n'a jamais été exécutée par les tests."
    reponse: vrai
    explication: "Vert : exécutée."
    phrase: "Vert : exécuté ; rouge : jamais exécuté."
  - affirmation: "100 % de couverture JaCoCo garantit que tout est vérifié."
    reponse: faux
    explication: "Une ligne exécutée n'est pas une ligne vérifiée."
    phrase: "Viser 100 % : une ligne exécutée n'est pas une ligne vérifiée, il faut des assertions."
---

## Définition

**JaCoCo** (*Java Code Coverage*) mesure la **couverture** des tests Java : quelles lignes et quelles branches ont été exécutées pendant les tests. Il produit un rapport HTML où les lignes couvertes sont en vert et les autres en rouge.

## Analogie

Un surligneur passé sur un livre pendant la lecture : à la fin, on voit tout de suite les pages jamais ouvertes.

## En pratique

```bash
# Lancer les tests puis générer le rapport de couverture (plugin jacoco-maven-plugin déclaré dans le pom.xml)
mvn test jacoco:report
# Le rapport s'ouvre dans un navigateur :
ls target/site/jacoco/index.html
```

## Pièges courants

- Viser 100 % : une ligne exécutée n'est pas une ligne vérifiée, il faut des assertions.
- Oublier les branches : un `if` couvert d'un seul côté laisse un cas jamais testé.

## À retenir

- Mesure la couverture des tests Java.
- Vert : exécuté ; rouge : jamais exécuté.
