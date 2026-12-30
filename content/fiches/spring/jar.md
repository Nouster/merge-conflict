---
mot: JAR
titre: "JAR"
niveau: 1
voir_aussi: ["BUILD", "TARGET"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Un fichier jar est une archive zip qui contient des classes Java."
    reponse: vrai
    explication: "Le format jar repose sur le format zip."
    phrase: "Un jar est une archive zip"
  - affirmation: "Un fichier jar contient uniquement des fichiers texte."
    reponse: faux
    explication: "Il contient des classes compilées et des ressources."
    phrase: "Croire qu'il contient le code source : il contient surtout des classes compilées."
---

## Définition

Archive **zip** qui regroupe des classes Java compilées et leurs ressources dans un seul fichier.

## Analogie

Comme une valise qui regroupe les affaires d'un voyage en un seul bagage.

## En pratique

```bash
java -jar target/demo-0.0.1.jar # lance l'archive
```

## Pièges courants

- Croire qu'il contient le code source : il contient surtout des classes compilées.
- Lancer un jar sans classe principale : Java ne sait pas par où commencer.

## À retenir

- Un jar est une archive zip
- java -jar lance une archive exécutable
