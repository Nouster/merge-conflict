---
mot: IMPLEMENTS
titre: implements
niveau: 2
voir_aussi: [INTERFACE, EXTENDS, OVERRIDE, INHERITANCE]
docs:
  - titre: The Java Tutorials – Implémenter une interface
    url: https://docs.oracle.com/javase/tutorial/java/IandI/usinginterface.html
defis:
  - affirmation: "Une classe qui `implements` une interface hérite du code de ses méthodes."
    reponse: faux
    explication: "Elle hérite d'un contrat : c'est à elle d'écrire le corps des méthodes abstraites."
    phrase: "Oublier de mettre `public` sur la méthode implémentée : une méthode d'interface est publique, on ne peut pas réduire sa visibilité."
  - affirmation: "Une classe peut `implements` plusieurs interfaces à la fois."
    reponse: vrai
    explication: "Les interfaces sont séparées par des virgules, contrairement à `extends` pour les classes."
    phrase: "Chaque méthode abstraite doit être écrite, sinon la classe doit être abstraite."
---

## Définition

Le mot-clé **`implements`** déclare qu'une classe **respecte le contrat** d'une ou plusieurs interfaces : elle doit fournir le corps de chaque méthode abstraite.

## Analogie

Un candidat qui signe un cahier des charges : il s'engage sur ce qu'il fera, pas sur la manière.

## En Java

```java
interface Volant {
    void voler();
}

class Oiseau implements Volant {
    @Override
    public void voler() {          // obligatoire : sinon la classe ne compile pas
        System.out.println("Battement d'ailes");
    }
}
```

## Pièges courants

- Oublier de mettre `public` sur la méthode implémentée : une méthode d'interface est publique, on ne peut pas réduire sa visibilité.
- Confondre avec `extends` : `implements` va vers une interface, `extends` vers une classe.

## À retenir

- Une classe `implements` des interfaces, séparées par des virgules.
- Chaque méthode abstraite doit être écrite, sinon la classe doit être abstraite.
