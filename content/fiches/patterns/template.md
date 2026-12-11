---
mot: TEMPLATE
titre: Patron de méthode (Template Method)
niveau: 3
voir_aussi: [STRATEGIE, ETAT, SOLID]
docs:
  - titre: Refactoring.Guru – Patron de méthode
    url: https://refactoring.guru/fr/design-patterns/template-method
defis:
  - affirmation: "Dans le patron Template, les sous-classes peuvent changer l'ordre des étapes."
    reponse: faux
    explication: "La méthode principale est `final` : la mère fixe l'ordre."
    phrase: "La mère fixe l'ordre, les filles remplissent les étapes."
  - affirmation: "Template s'appuie sur l'héritage, Stratégie sur la composition."
    reponse: vrai
    explication: "L'héritage lie plus fortement les classes."
    phrase: "Héritage, là où Stratégie utilise la composition."
---

## Définition

Le **patron de méthode** fixe l'**ordre des étapes** d'un algorithme dans une méthode `final` de la classe mère, et laisse les sous-classes **fournir certaines étapes**. La structure ne bouge pas, seuls les détails changent.

## Analogie

Un formulaire administratif : l'ordre des rubriques est imposé, chacun remplit les cases avec ses propres informations.

## En Java

```java
abstract class Rapport {
    final String generer() {          // l'ordre est fixé ici, une fois pour toutes
        return entete() + corps() + "\n-- fin --";
    }
    String entete() { return "RAPPORT\n"; }
    abstract String corps();          // l'étape que chaque sous-classe fournit
}

class RapportVentes extends Rapport {
    String corps() { return "Ventes : 42\n"; }
}

class Demo {
    public static void main(String[] args) {
        System.out.println(new RapportVentes().generer());
    }
}
```

## Pièges courants

- Oublier `final` sur la méthode principale : une sous-classe peut changer l'ordre et casser l'algorithme.
- L'utiliser quand une stratégie passée en paramètre suffirait : l'héritage lie fortement les classes.

## À retenir

- La mère fixe l'ordre, les filles remplissent les étapes.
- Méthode principale `final`.
- Héritage, là où Stratégie utilise la composition.
