---
mot: CDS
titre: "CDS (Class Data Sharing)"
niveau: 3
voir_aussi: ["HEAP", "MIN"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Le gain de CDS porte surtout sur le temps de démarrage."
    reponse: vrai
    explication: "Les classes déjà préparées sont relues depuis l'archive."
    phrase: "Surtout utile au démarrage"
  - affirmation: "CDS accélère le calcul des méthodes longues."
    reponse: faux
    explication: "Son effet porte sur le chargement des classes."
    phrase: "CDS rend le code plus rapide à l'exécution"
---

## Définition

Mécanisme de la JVM qui **archive les classes chargées** pour accélérer le démarrage suivant.

## Analogie

Comme photographier une cuisine préparée pour la retrouver en place au prochain service.

## En pratique

```bash
java -XX:ArchiveClassesAtExit=app.jsa -jar app.jar
java -XX:SharedArchiveFile=app.jsa -jar app.jar # lancements suivants
```

## Pièges courants

- CDS rend le code plus rapide à l'exécution
- Il faut recompiler l'application

## À retenir

- Surtout utile au démarrage
- L'archive dépend de la JVM et du classpath
