---
mot: COMMAND
titre: "Commande (patron)"
niveau: 3
voir_aussi: []
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Une commande peut être exécutée plus tard."
    reponse: vrai
    explication: "C'est son intérêt."
    phrase: "Une action devient un objet."
  - affirmation: "Une commande doit toujours être synchrone."
    reponse: faux
    explication: "Elle peut attendre."
    phrase: "Créer une classe par action quand une lambda suffit."
---

## Définition

Le patron « commande » **emballe une action dans un objet** pour la stocker ou la rejouer.

## Analogie

Un bon de commande en cuisine.

## En Java

```java
class Exemple {
  void exemple() {
    Runnable commande = () -> System.out.println("ok");
    commande.run();
  }
}
```

## Pièges courants

- Créer une classe par action quand une lambda suffit.
- Oublier de gérer l'annulation si on la promet.

## À retenir

- Une action devient un objet.
- On peut la mettre en file.
