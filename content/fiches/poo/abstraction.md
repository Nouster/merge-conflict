---
mot: ABSTRACTION
titre: Abstraction
niveau: 1
voir_aussi: [ABSTRAITE, INTERFACE, ENCAPSULATION, CLASSE]
docs:
  - titre: The Java Tutorials – Abstract Methods and Classes
    url: https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html
  - titre: Wikipédia – Abstraction (informatique)
    url: https://fr.wikipedia.org/wiki/Abstraction_(informatique)
defis:
  - affirmation: "Abstraction et encapsulation désignent exactement la même chose."
    reponse: faux
    explication: "Elles vont ensemble, mais l'abstraction choisit ce qu'on expose, l'encapsulation protège l'état."
    phrase: "Confondre abstraction (choisir ce qu'on expose) et encapsulation (protéger l'état interne) : elles vont ensemble mais ne sont pas la même chose."
  - affirmation: "Créer une interface pour une seule implémentation qui n'en aura jamais d'autre complique le code."
    reponse: vrai
    explication: "Abstraire trop tôt ajoute une couche sans bénéfice."
    phrase: "Abstraire trop tôt : créer une interface pour une seule implémentation qui n'en aura jamais d'autre complique le code."
---

## Définition

L'abstraction consiste à **ne garder d'un objet que ce qui compte pour le programme** et à masquer le reste. On manipule une idée générale (« un moyen de paiement ») sans se soucier des détails de chaque cas (carte, virement). C'est l'un des quatre piliers de la POO, avec l'encapsulation, l'héritage et le polymorphisme.

## Analogie

Conduire une voiture : volant, pédales, levier. On n'a pas besoin de savoir comment fonctionne l'injection du moteur pour rouler.

## En Java

```java
interface MoyenDePaiement {
    boolean payer(double montant);
}

class CarteBancaire implements MoyenDePaiement {
    @Override
    public boolean payer(double montant) {
        // contacter la banque, vérifier le plafond, etc.
        return montant <= 1500;
    }
}

class Caisse {
    // La caisse ne connaît que l'abstraction, pas les détails
    boolean encaisser(MoyenDePaiement moyen, double montant) {
        return moyen.payer(montant);
    }
}
```

## Pièges courants

- Confondre abstraction (choisir ce qu'on expose) et encapsulation (protéger l'état interne) : elles vont ensemble mais ne sont pas la même chose.
- Abstraire trop tôt : créer une interface pour une seule implémentation qui n'en aura jamais d'autre complique le code.

## À retenir

- Garder l'essentiel, cacher les détails.
- En Java : interfaces et classes abstraites.
- Le mot-clé `abstract` en vient directement.
