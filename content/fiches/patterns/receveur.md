---
mot: RECEVEUR
titre: Receveur (Commande)
niveau: 2
voir_aussi: [COMMANDE, EXECUTER, INVOQUEUR]
docs:
  - titre: Refactoring.Guru – Commande
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Le receveur connaît le bouton qui a déclenché la commande."
    reponse: faux
    explication: "Il ne connaît ni le bouton ni la commande."
    phrase: "Le receveur ne connaît ni le bouton ni la commande."
  - affirmation: "La commande garde une référence vers son receveur."
    reponse: vrai
    explication: "Elle lui demande de faire le travail."
    phrase: "La commande garde une référence vers son receveur."
---

## Définition

Dans le patron Commande, le **receveur** est l'objet qui **fait le vrai travail** : le document à imprimer, le compte à débiter. La commande garde une référence vers lui et lui transmet la demande.

## Analogie

Le cuisinier : il prépare le plat inscrit sur le bon, sans savoir quelle table l'a demandé.

## En Java

```java
class Document {   // le receveur : il sait vraiment imprimer
    void imprimer() { System.out.println("impression…"); }
}

interface Commande { void executer(); }

class CommandeImprimer implements Commande {
    private final Document receveur;
    CommandeImprimer(Document d) { this.receveur = d; }
    public void executer() { receveur.imprimer(); }   // transmet au receveur
}
```

## Pièges courants

- Faire dépendre le receveur des commandes ou de l'interface graphique.
- Dupliquer le travail du receveur dans chaque commande.

## À retenir

- La commande garde une référence vers son receveur.
- Le receveur ne connaît ni le bouton ni la commande.
