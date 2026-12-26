---
mot: "DEMETER"
titre: "Loi de Déméter"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un long enchaînement de getters couple à toute la structure."
    reponse: vrai
    explication: "Un changement casse l'appelant."
    phrase: "Ne pas traverser les objets."
  - affirmation: "La loi autorise à parcourir tout le graphe d'objets."
    reponse: faux
    explication: "Elle l'interdit."
    phrase: "Enchaîner `a.getB().getC()`."
---

## Définition

La **loi de Déméter** : un objet ne parle **qu'à ses voisins immédiats**.

## Analogie

On ne fouille pas dans la poche d'un ami.

## En Java

```java
class Wallet { int money; boolean has(int a) { return money >= a; } }
class Customer {
    private final Wallet wallet = new Wallet();
    boolean canPay(int a) { return wallet.has(a); }   // pas d'accès au portefeuille
}
```

## Pièges courants

- Enchaîner `a.getB().getC()`.
- Ajouter des méthodes relais partout sans réflexion.

## À retenir

- Ne pas traverser les objets.
- Demander, pas fouiller.
