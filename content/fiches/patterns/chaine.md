---
mot: CHAINE
titre: Chaîne de responsabilité
niveau: 3
voir_aussi: [COMMANDE, MEDIATEUR, DECORATEUR]
docs:
  - titre: Refactoring.Guru – Chaîne de responsabilité
    url: https://refactoring.guru/fr/design-patterns/chain-of-responsibility
defis:
  - affirmation: "Dans une chaîne de responsabilité, l'émetteur choisit le maillon qui traitera la demande."
    reponse: faux
    explication: "Il ne connaît pas le destinataire final."
    phrase: "L'émetteur ne connaît pas le destinataire final."
  - affirmation: "Une chaîne circulaire provoque une boucle infinie."
    reponse: vrai
    explication: "La demande tourne sans fin."
    phrase: "Construire une chaîne circulaire : boucle infinie."
---

## Définition

La **chaîne de responsabilité** fait passer une demande le long d'une **chaîne de gestionnaires**. Chacun décide de la traiter, de la refuser ou de la **transmettre au suivant**. L'émetteur ne sait pas qui la traitera. Les filtres de servlet Java (`FilterChain`) et les intercepteurs de Spring fonctionnent ainsi.

## Analogie

Une demande de remboursement en entreprise : le manager valide jusqu'à 500 €, au-delà il transmet au directeur, puis au directeur financier.

## En Java

```java
abstract class Validateur {
    private Validateur suivant;

    Validateur puis(Validateur suivant) {
        this.suivant = suivant;
        return suivant;
    }

    String traiter(double montant) {
        if (peutValider(montant)) return getClass().getSimpleName() + " valide " + montant + " €";
        if (suivant != null) return suivant.traiter(montant);
        return "refusé : " + montant + " €";
    }

    abstract boolean peutValider(double montant);
}

class Manager extends Validateur { boolean peutValider(double m) { return m <= 500; } }
class Directeur extends Validateur { boolean peutValider(double m) { return m <= 5_000; } }
class Daf extends Validateur { boolean peutValider(double m) { return m <= 50_000; } }

class Demo {
    static void lancer() {
        Validateur chaine = new Manager();
        chaine.puis(new Directeur()).puis(new Daf());
        System.out.println(chaine.traiter(1_200));   // Directeur valide 1200.0 €
    }
}
```

## Pièges courants

- Oublier le cas où personne ne traite la demande.
- Construire une chaîne circulaire : boucle infinie.
- Rendre le résultat dépendant d'un ordre de maillons non documenté.

## À retenir

- Chaque maillon traite ou transmet.
- L'émetteur ne connaît pas le destinataire final.
- Filtres de servlet, intercepteurs, middlewares.
