---
mot: ENUM
titre: enum
niveau: 2
voir_aussi: [CLASSE, STATIQUE, FINAL]
docs:
  - titre: Tutoriel Java (Oracle) – Enum Types
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html
defis:
  - affirmation: "Il est sûr d'enregistrer `ordinal()` d'un enum en base."
    reponse: faux
    explication: "Ajouter une valeur au milieu décale toutes les autres."
    phrase: "Enregistrer `ordinal()` en base : ajouter une valeur au milieu décale toutes les autres."
  - affirmation: "Un enum peut porter des attributs et des méthodes."
    reponse: vrai
    explication: "C'est une vraie classe aux valeurs fixes."
    phrase: "Peut porter des attributs et des méthodes."
---

## Définition

Un **`enum`** est un type qui n'accepte qu'une **liste fixe de valeurs nommées** : les jours, les statuts d'une commande. Le compilateur refuse toute autre valeur, et en Java un enum peut avoir des attributs et des méthodes.

## Analogie

Les cases à cocher d'un formulaire : on choisit parmi les options imprimées, on ne peut pas en inventer une.

## En Java

```java
enum Statut {
    EN_ATTENTE("⏳"), PAYEE("✓"), ANNULEE("✗");

    final String icone;
    Statut(String icone) { this.icone = icone; }
}

class Demo {
    public static void main(String[] args) {
        Statut s = Statut.PAYEE;
        System.out.println(s + " " + s.icone);   // PAYEE ✓
    }
}
```

## Pièges courants

- Utiliser des `String` ou des `int` pour des statuts : une faute de frappe passe à la compilation.
- Enregistrer `ordinal()` en base : ajouter une valeur au milieu décale toutes les autres.

## À retenir

- Une liste fixe de valeurs nommées.
- Vérifié à la compilation.
- Peut porter des attributs et des méthodes.
