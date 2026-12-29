---
mot: RECEIVER
titre: Receiver (destinataire)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Receiver (destinataire)
  url: https://refactoring.guru/design-patterns/command
defis:
- affirmation: Dans le patron Command, le destinataire réalise l'action.
  reponse: vrai
  explication: La commande délègue au destinataire.
  phrase: La commande délègue au destinataire.
- affirmation: Dans le patron Command, le bouton doit connaître la classe qui fait le travail.
  reponse: faux
  explication: Elle délègue à son destinataire.
  phrase: 'Mettre le travail dans la commande : elle délègue à son destinataire.'
---

## Définition

Objet qui **exécute réellement le travail demandé**, par exemple par une commande. L'appelant reste ainsi séparé des détails d'exécution.

## Analogie

Le cuisinier : le serveur transmet le bon, mais c'est lui qui prépare le plat.

## En Java

```java
class Lampe { void allumer() {} } // fait le vrai travail
class Allumer implements Runnable {
    private final Lampe lampe;
    Allumer(Lampe l) { lampe = l; }
    public void run() { lampe.allumer(); }
}
```

## Pièges courants

- Mettre le travail dans la commande : elle délègue à son destinataire.
- Faire connaître la lampe au bouton : il ne connaît que la commande.

## À retenir

- La commande délègue au destinataire.
- L'appelant ignore qui travaille.
