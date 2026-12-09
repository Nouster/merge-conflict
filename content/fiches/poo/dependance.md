---
mot: DEPENDANCE
titre: Dépendance
niveau: 2
voir_aussi: [ASSOCIATION, COUPLAGE, PARAMETRE, DELEGATION]
docs:
  - titre: Wikipédia – Dépendance (UML)
    url: https://fr.wikipedia.org/wiki/Diagramme_de_classes
defis:
  - affirmation: "Une dépendance se traduit par un attribut dans la classe."
    reponse: faux
    explication: "Elle est plus faible : la classe utilise l'autre juste le temps d'une méthode (paramètre, variable locale)."
    phrase: "Confondre avec l'association : ici, rien n'est mémorisé entre deux appels."
  - affirmation: "Plus une classe a de dépendances, plus elle est difficile à tester seule."
    reponse: vrai
    explication: "Il faut fournir ou simuler chacune des classes dont elle dépend."
    phrase: "Moins de dépendances, moins de couplage."
---

## Définition

Une **dépendance** existe quand une classe **utilise** une autre sans la conserver : en **paramètre**, en **variable locale** ou en **valeur de retour**. Si l'autre classe change, la première peut devoir changer.

## Analogie

Un cuisinier qui emprunte un couteau pour une recette : il l'utilise, mais ne le garde pas.

## En Java

```java
class Imprimante {
    void imprimer(Document d) {          // dépendance : Document n'est pas un attribut
        System.out.println(d.texte());
    }
}

class Document {
    String texte() { return "Contrat"; }
}
```

## Pièges courants

- Confondre avec l'association : ici, rien n'est mémorisé entre deux appels.
- Dépendre d'une classe concrète : mieux vaut dépendre d'une interface.

## À retenir

- Dépendance = usage ponctuel, association = lien durable.
- Moins de dépendances, moins de couplage.
