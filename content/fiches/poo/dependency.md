---
mot: DEPENDENCY
titre: "Dépendance"
niveau: 3
voir_aussi: [COUPLING]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Une dépendance injectée se remplace en test."
    reponse: vrai
    explication: "C'est l'intérêt de l'injection."
    phrase: "L'injecter par le constructeur."
  - affirmation: "Toute dépendance doit être créée avec `new` dans la classe."
    reponse: faux
    explication: "On peut la recevoir de l'extérieur."
    phrase: "Créer la dépendance dans la classe et ne plus pouvoir la remplacer."
---

## Définition

Une dépendance est **un objet ou une bibliothèque dont un autre a besoin**.

## Analogie

Une lampe qui a besoin d'une ampoule.

## En Java

```java
class Service {
  private final Runnable tache;
  Service(Runnable tache) { this.tache = tache; } // dépendance reçue
}
```

## Pièges courants

- Créer la dépendance dans la classe et ne plus pouvoir la remplacer.
- Accumuler des bibliothèques inutiles.

## À retenir

- L'injecter par le constructeur.
- Dépendre d'une interface.
