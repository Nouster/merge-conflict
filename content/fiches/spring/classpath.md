---
mot: CLASSPATH
titre: Classpath
niveau: 3
voir_aussi: [AUTOCONFIG, EXCLUDE, STARTER]
docs:
  - titre: Spring Boot – Auto-configuration
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Le classpath est le chemin du dossier de l'application sur le disque."
    reponse: faux
    explication: "C'est la liste des jars et dossiers où la JVM cherche les classes."
    phrase: "Oublier une dépendance `runtime` : tout compile et plante au lancement."
  - affirmation: "`ClassNotFoundException` au lancement signale souvent une bibliothèque absente du classpath."
    reponse: vrai
    explication: "La JVM ne trouve pas la classe."
    phrase: "Le classpath dicte ce que Boot configure."
---

## Définition

Le **classpath** est la **liste des jars et dossiers où la JVM cherche les classes**. Ce qu'il contient décide de ce que Spring Boot configure : un starter ajoute des jars, et l'auto-configuration réagit.

## Analogie

Les rayons d'une bibliothèque : la JVM ne trouve que les livres posés sur ces rayons.

## En pratique

```bash
java -cp "app.jar:libs/*" com.exemple.DemoApplication      # la JVM cherche les classes ici
```

## Pièges courants

- Oublier une dépendance `runtime` : tout compile et plante au lancement.
- Avoir deux versions d'une même bibliothèque : la première trouvée l'emporte.

## À retenir

- Le classpath dicte ce que Boot configure.
- `ClassNotFoundException` : un jar manque.
