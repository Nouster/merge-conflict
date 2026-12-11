---
mot: DRY
titre: DRY (Don't Repeat Yourself)
niveau: 3
voir_aussi: [SOLID, INJECTION, REPOSITORY]
docs:
  - titre: The Pragmatic Programmer – DRY
    url: https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/
defis:
  - affirmation: "Fusionner deux codes qui se ressemblent par hasard crée un couplage."
    reponse: vrai
    explication: "Ils évolueront différemment."
    phrase: "Ne pas fusionner ce qui se ressemble par hasard."
  - affirmation: "DRY ne concerne que le code."
    reponse: faux
    explication: "Une règle dupliquée dans la base et la doc viole aussi DRY."
    phrase: "Croire qu'il ne concerne que le code : une règle dupliquée dans la base, la doc et le code viole aussi DRY."
---

## Définition

**DRY** (*Don't Repeat Yourself*) demande que **chaque connaissance** du système, comme une règle métier, ait **une seule représentation**. Deux copies d'une même règle finissent toujours par diverger, et l'une des deux devient fausse.

## Analogie

Un seul calendrier familial accroché au frigo : avec un calendrier par personne, les rendez-vous finissent par ne plus correspondre.

## En Java

```java
class Tva {
    static final double TAUX = 0.20;                  // la règle, à un seul endroit
    static double ttc(double ht) { return ht * (1 + TAUX); }
}

class Panier {
    double total(double ht) { return Tva.ttc(ht); }   // au lieu de recopier ht * 1.2
}

class Facture {
    double montant(double ht) { return Tva.ttc(ht); }
}

class Demo {
    public static void main(String[] args) {
        System.out.println(new Panier().total(100) == new Facture().montant(100));
    }
}
```

## Pièges courants

- Fusionner deux morceaux de code qui se ressemblent par hasard : ils évolueront différemment, et la fusion crée un couplage.
- Croire qu'il ne concerne que le code : une règle dupliquée dans la base, la doc et le code viole aussi DRY.

## À retenir

- Une connaissance, un seul endroit.
- Dupliquer une règle, c'est préparer une incohérence.
- Ne pas fusionner ce qui se ressemble par hasard.
