---
mot: PONT
titre: Pont
niveau: 2
voir_aussi: [ADAPTATEUR, STRATEGIE, COMPOSITION]
docs:
  - titre: Refactoring.Guru – Pont
    url: https://refactoring.guru/fr/design-patterns/bridge
defis:
  - affirmation: "Le Pont se pense dès la conception, l'Adaptateur répare après coup."
    reponse: vrai
    explication: "Leurs intentions diffèrent."
    phrase: "Pensé dès la conception (l'Adaptateur, lui, répare après coup)."
  - affirmation: "Le Pont est utile même quand une seule dimension varie."
    reponse: faux
    explication: "Une interface simple suffit alors."
    phrase: "L'utiliser quand une seule dimension varie : une interface simple suffit."
---

## Définition

Le **Pont** sépare une **abstraction** de son **implémentation** pour qu'elles évoluent indépendamment. Au lieu d'une hiérarchie qui croise toutes les combinaisons (`TelecommandeTV`, `TelecommandeRadio`, `TelecommandeAvanceeTV`…), l'abstraction **contient** une implémentation. JDBC suit ce principe : le même code parle à toutes les bases via des pilotes.

## Analogie

Une télécommande universelle et des appareils : on peut changer de télécommande sans changer de télé, et inversement, tant qu'elles parlent le même protocole.

## En Java

```java
interface Appareil {
    void allumer();
    void volume(int v);
}

class Tele implements Appareil {
    public void allumer() { System.out.println("TV allumée"); }
    public void volume(int v) { System.out.println("TV volume " + v); }
}

class Radio implements Appareil {
    public void allumer() { System.out.println("Radio allumée"); }
    public void volume(int v) { System.out.println("Radio volume " + v); }
}

// Abstraction : elle contient l'implémentation (le pont)
class Telecommande {
    protected final Appareil appareil;
    Telecommande(Appareil appareil) { this.appareil = appareil; }
    void marche() { appareil.allumer(); }
}

class TelecommandeAvancee extends Telecommande {
    TelecommandeAvancee(Appareil appareil) { super(appareil); }
    void silence() { appareil.volume(0); }
}

// new TelecommandeAvancee(new Radio()).silence();  chaque côté du pont évolue sans toucher à l'autre
```

## Pièges courants

- L'utiliser quand une seule dimension varie : une interface simple suffit.
- Laisser l'abstraction dépendre d'une implémentation concrète.
- Confondre avec l'Adaptateur, qui corrige après coup une incompatibilité.

## À retenir

- Deux hiérarchies indépendantes reliées par composition.
- Évite l'explosion des combinaisons de classes.
- Pensé dès la conception (l'Adaptateur, lui, répare après coup).
