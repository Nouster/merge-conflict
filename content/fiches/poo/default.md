---
mot: DEFAULT
titre: Méthode default
niveau: 3
voir_aussi: [INTERFACE, MIXIN, ABSTRAITE]
docs:
  - titre: Tutoriel Java (Oracle) – Default Methods
    url: https://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html
defis:
  - affirmation: "Une méthode `default` permet de donner des attributs d'instance à une interface."
    reponse: faux
    explication: "Une interface ne peut toujours pas avoir d'état."
    phrase: "S'en servir pour donner un état à une interface : elle ne peut toujours pas avoir d'attribut d'instance."
  - affirmation: "Une classe qui implémente deux interfaces avec la même méthode `default` doit la redéfinir."
    reponse: vrai
    explication: "Sinon, l'appel serait ambigu."
    phrase: "Une classe qui implémente deux interfaces avec la même méthode `default` doit la redéfinir."
---

## Définition

Une méthode **`default`** est une méthode d'**interface avec du code**. Elle permet d'ajouter une méthode à une interface **sans casser** les classes qui l'implémentent déjà. Introduite en Java 8.

## Analogie

Une nouvelle clause ajoutée au règlement avec une valeur par défaut : les anciens contrats restent valables, ceux qui le veulent la précisent.

## En Java

```java
interface Volant {
    String nom();
    default String atterrir() {             // code fourni par l'interface
        return nom() + " atterrit";
    }
}

class Canard implements Volant {
    public String nom() { return "Canard"; } // atterrir() est hérité
}

class Demo {
    public static void main(String[] args) {
        System.out.println(new Canard().atterrir());
    }
}
```

## Pièges courants

- Une classe qui implémente deux interfaces avec la même méthode `default` doit la redéfinir.
- S'en servir pour donner un état à une interface : elle ne peut toujours pas avoir d'attribut d'instance.

## À retenir

- Méthode d'interface avec du code.
- Fait évoluer une interface sans casser ses implémentations.
- Toujours pas d'état.
