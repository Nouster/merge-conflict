---
mot: SUBCLASS
titre: "Sous-classe"
niveau: 2
voir_aussi: [SUPERCLASS, EXTENDS]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une sous-classe peut redéfinir des méthodes héritées."
    reponse: vrai
    explication: "C'est la spécialisation."
    phrase: "Elle hérite des membres non privés."
  - affirmation: "Une sous-classe hérite des constructeurs."
    reponse: faux
    explication: "Ils ne sont pas hérités."
    phrase: "Créer des sous-classes pour de simples différences de données."
---

## Définition

Une sous-classe est **une classe qui en étend une autre** et peut la spécialiser.

## Analogie

Une espèce à l'intérieur d'une famille.

## En Java

```java
class Vehicule { }
class Camion extends Vehicule { }
```

## Pièges courants

- Créer des sous-classes pour de simples différences de données.
- Briser le contrat de la classe mère.

## À retenir

- Elle hérite des membres non privés.
- Elle doit respecter le parent.
