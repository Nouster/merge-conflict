---
mot: AGENT
titre: "Agent Java"
niveau: 3
voir_aussi: [COVERAGE, JACOCO, MOCKITO]
docs:
  - titre: "Java API – java.lang.instrument"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.instrument/java/lang/instrument/package-summary.html
defis:
  - affirmation: "Un agent Java peut instrumenter les classes sans modifier le code source."
    reponse: vrai
    explication: "Il agit sur le bytecode."
    phrase: "Il instrumente le bytecode sans toucher aux sources."
  - affirmation: "`-javaagent` peut se placer après le nom du JAR à exécuter."
    reponse: faux
    explication: "Il serait transmis au programme."
    phrase: "Placer `-javaagent` après `-jar app.jar` : il devient un argument du programme."
---

## Définition

Un **agent Java** est un JAR qui **modifie le bytecode au chargement des classes**, activé par `-javaagent`. JaCoCo s'en sert pour mesurer la couverture, Mockito pour certaines doublures.

## Analogie

Un arbitre équipé d'un compteur, placé à la porte : il marque chaque joueur à son entrée.

## En pratique

```bash
# Mesurer la couverture avec l'agent JaCoCo
java -javaagent:jacocoagent.jar=destfile=jacoco.exec -jar app.jar

# Déclarer l'agent de Mockito au lancement des tests
# (argument JVM à passer au lanceur de tests)
# -javaagent:/chemin/vers/mockito-core.jar
```

## Pièges courants

- Écraser les arguments JVM de Surefire et perdre l'agent JaCoCo : la couverture disparaît.
- Placer `-javaagent` après `-jar app.jar` : il devient un argument du programme.

## À retenir

- Il se déclare avec `-javaagent`, avant le programme.
- Il instrumente le bytecode sans toucher aux sources.
