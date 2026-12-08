---
mot: CONSTRUCTEUR
titre: Constructeur
niveau: 1
voir_aussi: [NEW, THIS, SUPER, SURCHARGE]
docs:
  - titre: The Java Tutorials – Providing Constructors for Your Classes
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html
defis:
  - affirmation: "`void Commande(...)` déclare un constructeur de la classe Commande."
    reponse: faux
    explication: "Avec un type de retour, c'est une méthode ordinaire."
    phrase: "Écrire `void Commande(...)` : ce n'est plus un constructeur mais une méthode ordinaire."
  - affirmation: "Dès qu'on écrit un constructeur avec paramètres, Java ne fournit plus le constructeur sans paramètre."
    reponse: vrai
    explication: "Il faut l'écrire soi-même si on en a besoin."
    phrase: "Dès qu'on écrit un constructeur avec paramètres, Java ne fournit plus le constructeur sans paramètre par défaut."
---

## Définition

Un constructeur est une méthode spéciale **appelée automatiquement à la création d'un objet** avec `new`. Il sert à initialiser l'objet dans un état valide. En Java, il porte **le nom de la classe** et n'a **pas de type de retour**, même pas `void`.

## Analogie

La mise en service d'un téléphone neuf : on choisit la langue et le code PIN avant de pouvoir l'utiliser.

## En Java

```java
class Commande {
    private final String client;
    private final int quantite;

    Commande(String client, int quantite) {
        if (quantite <= 0) throw new IllegalArgumentException("Quantité invalide");
        this.client = client;
        this.quantite = quantite;
    }

    // Surcharge : un second constructeur qui délègue au premier
    Commande(String client) {
        this(client, 1);
    }
}
```

## Pièges courants

- Écrire `void Commande(...)` : ce n'est plus un constructeur mais une méthode ordinaire.
- Dès qu'on écrit un constructeur avec paramètres, Java ne fournit plus le constructeur sans paramètre par défaut.
- Appeler `this(...)` ou `super(...)` ailleurs qu'en première ligne : erreur de compilation.

## À retenir

- Même nom que la classe, pas de type de retour.
- Rôle : garantir qu'un objet naît dans un état valide.
- `this(...)` appelle un autre constructeur de la classe, `super(...)` celui de la classe mère.
