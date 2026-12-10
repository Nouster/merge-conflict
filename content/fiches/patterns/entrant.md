---
mot: ENTRANT
titre: Port entrant
niveau: 3
voir_aussi: [HEXAGONALE, SORTANT, ADAPTATEUR]
docs:
  - titre: Alistair Cockburn – Hexagonal Architecture
    url: https://alistair.cockburn.us/hexagonal-architecture/
defis:
  - affirmation: "Un port entrant est l'interface dont le métier a besoin pour sauver ses données."
    reponse: faux
    explication: "Ça, c'est un port sortant."
    phrase: "Un port entrant est une interface que l'extérieur appelle."
  - affirmation: "Un contrôleur web et un test peuvent appeler le même port entrant."
    reponse: vrai
    explication: "Ce sont deux adaptateurs d'entrée."
    phrase: "Un contrôleur web et un test peuvent appeler le même port entrant."
---

## Définition

Un port **entrant** est une **interface que l'extérieur appelle** pour utiliser le métier : `PasserCommande`, `InscrireEleve`. Un contrôleur web, une ligne de commande ou un test sont des **adaptateurs d'entrée** qui l'appellent.

## Analogie

Le guichet d'une banque : clients, conseillers et distributeurs passent tous par lui pour agir sur un compte.

## En Java

```java
// Port entrant : ce que le métier propose à l'extérieur
interface PasserCommande { long executer(String produit, int quantite); }

class ServicePasserCommande implements PasserCommande {
    public long executer(String produit, int quantite) { return 42; }
}

// Adaptateur d'entrée : il traduit une requête HTTP en appel du port
class ControleurCommandes {
    private final PasserCommande port;
    ControleurCommandes(PasserCommande port) { this.port = port; }
    String post(String produit, String qte) { return "créée : " + port.executer(produit, Integer.parseInt(qte)); }
}
```

## Pièges courants

- Confondre port entrant (appelé par l'extérieur) et port sortant (appelé par le métier).
- Faire appeler directement les classes du domaine par le contrôleur, sans port.

## À retenir

- Un port entrant est une interface que l'extérieur appelle.
- Un contrôleur web et un test peuvent appeler le même port entrant.
