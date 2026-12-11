---
mot: CONCEPTION
titre: Conception orientée objet
niveau: 1
voir_aussi: [PATRON, GOF, CREATION]
docs:
  - titre: Wikipédia – Patron de conception
    url: https://fr.wikipedia.org/wiki/Patron_de_conception
defis:
  - affirmation: "Une bonne conception choisit ses patrons avant de comprendre le problème."
    reponse: faux
    explication: "Les patrons sont des outils, pas un but."
    phrase: "Choisir les patrons avant d'avoir compris le problème."
  - affirmation: "Tout concevoir dans le détail à l'avance est risqué : le besoin changera."
    reponse: vrai
    explication: "On vise du code facile à changer."
    phrase: "Concevoir tout à l'avance dans le détail : le besoin changera."
---

## Définition

La **conception** est l'étape où l'on décide **comment** organiser le code : quelles classes, quelles responsabilités, quelles dépendances. Les patrons de conception en sont des briques réutilisables. Une bonne conception rend le code facile à **changer** : chaque modification touche peu de classes.

## Analogie

Les plans d'un architecte avant le chantier : ils ne posent aucune brique, mais décident où passeront les murs, les portes et les tuyaux.

## En Java

```java
// Conception guidée par les responsabilités : chaque classe a un rôle clair.

interface Paiement {
    boolean payer(double montant);
}

class CarteBancaire implements Paiement {
    public boolean payer(double montant) { return montant <= 1000; }
}

class Facture {
    private final double montant;
    Facture(double montant) { this.montant = montant; }
    double montant() { return montant; }
}

class Caisse {
    private final Paiement paiement;   // dépend d'une abstraction, pas d'une classe concrète

    Caisse(Paiement paiement) { this.paiement = paiement; }

    boolean encaisser(Facture f) {
        return paiement.payer(f.montant());
    }
}

// Ajouter PayPal = une nouvelle classe, sans toucher à Caisse ni à Facture.
```

## Pièges courants

- Concevoir tout à l'avance dans le détail : le besoin changera.
- Ne rien concevoir et tout mettre dans une seule classe.
- Choisir les patrons avant d'avoir compris le problème.

## À retenir

- Décider des responsabilités et des dépendances.
- Viser du code facile à changer.
- Les patrons sont des outils, pas un but.
