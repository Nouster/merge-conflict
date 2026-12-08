---
mot: ETAT
titre: État
niveau: 3
voir_aussi: [STRATEGIE, MEMENTO, COMMANDE]
docs:
  - titre: Refactoring.Guru – État
    url: https://refactoring.guru/fr/design-patterns/state
defis:
  - affirmation: "En Java, le patron État s'écrit souvent avec une `enum` à méthodes abstraites."
    reponse: vrai
    explication: "Chaque valeur porte son comportement."
    phrase: "En Java : souvent une `enum` à méthodes abstraites."
  - affirmation: "État et Stratégie sont le même patron."
    reponse: faux
    explication: "Avec État, l'objet change lui-même d'état au fil du temps."
    phrase: "Confondre avec la Stratégie : ici, c'est l'objet lui-même qui change d'état au fil du temps."
---

## Définition

Le patron **État** permet à un objet de **changer de comportement** quand son état interne change, comme s'il changeait de classe. Chaque état est une classe (ou une constante d'`enum`) qui implémente le comportement propre à cet état et décide de l'état suivant. On remplace ainsi de longs `switch` répétés dans chaque méthode.

## Analogie

Un feu tricolore : appuyer sur « suivant » ne fait pas la même chose selon qu'il est rouge, vert ou orange, et chaque couleur sait quelle est la suivante.

## En Java

```java
enum Feu {
    VERT {
        Feu suivant() { return ORANGE; }
        boolean peutPasser() { return true; }
    },
    ORANGE {
        Feu suivant() { return ROUGE; }
        boolean peutPasser() { return false; }
    },
    ROUGE {
        Feu suivant() { return VERT; }
        boolean peutPasser() { return false; }
    };

    abstract Feu suivant();
    abstract boolean peutPasser();
}

class Carrefour {
    private Feu feu = Feu.ROUGE;

    void tick() {
        feu = feu.suivant();   // le comportement change avec l'état
    }

    boolean voituresPassent() {
        return feu.peutPasser();
    }
}
```

## Pièges courants

- Garder des `switch (etat)` dans chaque méthode : c'est ce que le patron élimine.
- Laisser n'importe quelle classe changer l'état : les transitions doivent rester dans les états.
- Confondre avec la Stratégie : ici, c'est l'objet lui-même qui change d'état au fil du temps.

## À retenir

- Un état = un comportement + ses transitions.
- En Java : souvent une `enum` à méthodes abstraites.
- Remplace les `switch` répétés.
