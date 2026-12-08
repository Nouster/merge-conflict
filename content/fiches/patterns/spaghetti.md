---
mot: SPAGHETTI
titre: Code spaghetti
niveau: 1
voir_aussi: [PATRON, KISS, STRUCTURE]
docs:
  - titre: Wikipédia – Programmation spaghetti
    url: https://fr.wikipedia.org/wiki/Programmation_spaghetti
defis:
  - affirmation: "On démêle un code spaghetti par petits refactorings, avec des tests."
    reponse: vrai
    explication: "Pas en réécrivant tout d'un coup."
    phrase: "Tout réécrire d'un coup : on démêle par petits refactorings, avec des tests."
  - affirmation: "Ajouter un `if` pour chaque bug garde le code propre."
    reponse: faux
    explication: "Le plat s'emmêle."
    phrase: "Ajouter un `if` de plus « juste pour ce cas » à chaque bug : le plat s'emmêle."
---

## Définition

Le **code spaghetti** est emmêlé : tout dépend de tout, les responsabilités se mélangent, et toucher une ligne en casse une autre ailleurs. C'est un **anti-patron**, une mauvaise solution récurrente à reconnaître.

## Analogie

Les câbles derrière la télé : on tire sur celui de la box et c'est la lampe qui s'éteint.

## En Java

```java
class Commande {
    // Spaghetti : calcul, affichage et envoi d'email mélangés dans une seule méthode
    void valider(int prix, String email) {
        int total = prix + prix / 5;
        System.out.println("Total : " + total);
        if (email.contains("@")) System.out.println("Email envoyé à " + email);
    }
}
```

## Pièges courants

- Ajouter un `if` de plus « juste pour ce cas » à chaque bug : le plat s'emmêle.
- Tout réécrire d'un coup : on démêle par petits refactorings, avec des tests.

## À retenir

- Tout dépend de tout.
- Un anti-patron.
- On le démêle pas à pas.
