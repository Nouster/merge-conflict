---
mot: COUPLING
titre: Coupling (couplage)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Coupling (couplage)
  url: https://fr.wikipedia.org/wiki/Couplage_(informatique)
defis:
- affirmation: Dépendre d'un contrat plutôt que d'une classe concrète réduit le couplage.
  reponse: vrai
  explication: Un couplage faible limite la propagation des changements.
  phrase: Un couplage faible limite la propagation des changements.
- affirmation: Créer ses dépendances avec new au cœur du métier réduit le couplage.
  reponse: faux
  explication: Les recevoir sous forme d'interfaces.
  phrase: 'Créer ses dépendances avec new au cœur du métier : les recevoir sous forme d''interfaces.'
---

## Définition

Le couplage mesure **à quel point un module dépend des détails d'un autre**. Plus il est faible, plus on peut modifier ou tester une partie seule.

## Analogie

Une lampe avec une prise se débranche, une lampe soudée au mur impose de casser le mur.

## En Java

```java
class Alert {
    interface Sender { void send(String text); }
    private final Sender sender; // dépend d'un contrat, pas d'une classe concrète
    Alert(Sender sender) { this.sender = sender; }
    void fire() { sender.send("Alerte"); }
}
```

## Pièges courants

- Créer ses dépendances avec new au cœur du métier : les recevoir sous forme d'interfaces.
- Viser un couplage nul : garder des dépendances peu nombreuses, explicites et stables.

## À retenir

- Un couplage faible limite la propagation des changements.
- On vise un couplage faible et une cohésion forte.
