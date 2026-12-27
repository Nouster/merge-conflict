---
mot: ABSTRAITE
titre: Classe abstraite
niveau: 2
voir_aussi: [INTERFACE, INHERITANCE, POLYMORPHISME, ABSTRACTION]
docs:
  - titre: The Java Tutorials – Abstract Methods and Classes
    url: https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html
defis:
  - affirmation: "`new Employe(\"Ana\")` compile si Employe est une classe abstraite."
    reponse: faux
    explication: "On ne peut pas instancier une classe abstraite."
    phrase: "`new Employe(\"Ana\")` ne compile pas."
  - affirmation: "Une classe abstraite peut avoir un constructeur, des attributs et du code."
    reponse: vrai
    explication: "Seul `new` lui est interdit ; ses filles concrètes utilisent son constructeur."
    phrase: "`abstract class` : pas de `new`, mais peut avoir constructeur, attributs et code."
---

## Définition

Une classe abstraite (`abstract class`) est une classe **qu'on ne peut pas instancier**. Elle sert de base commune à des classes filles : elle peut contenir des attributs, du code, et des **méthodes abstraites** (sans corps) que chaque fille devra obligatoirement écrire.

## Analogie

« Instrument de musique » : on ne joue jamais d'un instrument en général, mais toujours d'une guitare ou d'un piano. Tous ont un nom et s'accordent, chacun produit le son à sa façon.

## En Java

```java
abstract class Employe {
    protected final String nom;

    Employe(String nom) {
        this.nom = nom;
    }

    abstract double salaireMensuel();   // pas de corps : chaque fille l'écrit

    String fichePaie() {                // code commun
        return nom + " : " + salaireMensuel() + " €";
    }
}

class Salarie extends Employe {
    Salarie(String nom) { super(nom); }
    @Override double salaireMensuel() { return 2400; }
}

class Stagiaire extends Employe {
    Stagiaire(String nom) { super(nom); }
    @Override double salaireMensuel() { return 650; }
}
```

## Pièges courants

- `new Employe("Ana")` ne compile pas.
- Une classe qui contient une méthode `abstract` doit être déclarée `abstract`.
- Classe abstraite ou interface ? Classe abstraite pour partager du **code et un état** entre classes proches ; interface pour un **contrat** que des classes sans lien peuvent respecter.

## À retenir

- `abstract class` : pas de `new`, mais peut avoir constructeur, attributs et code.
- Méthode `abstract` = à écrire dans chaque classe fille concrète.
- Une classe n'hérite que d'une seule classe, abstraite ou non.
