---
mot: ECRITURE
titre: Côté écriture (CQRS)
niveau: 3
voir_aussi: [CQRS, LECTURE, COMMANDE, METIER]
docs:
  - titre: Martin Fowler – CQRS
    url: https://martinfowler.com/bliki/CQRS.html
defis:
  - affirmation: "Le côté écriture de CQRS renvoie les données des écrans."
    reponse: faux
    explication: "Il traite les commandes ; les écrans lisent le côté lecture."
    phrase: "Le côté écriture traite les commandes ; les écrans lisent le côté lecture."
  - affirmation: "Le côté écriture peut refuser une commande qui viole une règle."
    reponse: vrai
    explication: "Une commande est une demande, pas un fait."
    phrase: "Le côté écriture peut refuser une commande qui viole une règle."
---

## Définition

Dans CQRS, le **côté écriture** reçoit les **commandes** (`Expedier`, `Annuler`), **vérifie les règles** métier et **change l'état**. Il peut refuser une commande. Il ne sert pas à afficher : c'est le rôle du côté lecture.

## Analogie

Le guichet des réclamations : on y dépose une demande, qui est examinée et peut être refusée.

## En Java

```java
record Expedier(long commandeId) {}   // une commande : une intention

class GestionnaireExpedition {
    void traiter(Expedier cmd, boolean payee) {
        if (!payee) throw new IllegalStateException("refusée : commande impayée");   // règle vérifiée
        System.out.println("commande " + cmd.commandeId() + " expédiée");
    }
}
```

## Pièges courants

- Renvoyer des données d'affichage depuis le côté écriture.
- Croire qu'une commande est toujours acceptée.

## À retenir

- Le côté écriture peut refuser une commande qui viole une règle.
- Le côté écriture traite les commandes ; les écrans lisent le côté lecture.
