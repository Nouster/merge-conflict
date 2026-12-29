---
mot: MEDIATOR
titre: Mediator
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Mediator
  url: https://refactoring.guru/design-patterns/mediator
defis:
- affirmation: Avec Mediator, les participants communiquent par un objet central.
  reponse: vrai
  explication: Les participants ne connaissent que le centre.
  phrase: Les participants ne connaissent que le centre.
- affirmation: Avec Mediator, chaque participant garde une référence directe vers tous les autres.
  reponse: faux
  explication: Ils passent par l'objet central.
  phrase: 'Laisser les membres s''appeler directement : ils passent par l''objet central.'
---

## Définition

Patron où **un objet central coordonne les échanges entre les autres**. Ceux-ci ne se connaissent plus directement.

## Analogie

La tour de contrôle : les avions lui parlent au lieu de se coordonner entre eux.

## En Java

```java
class Salon {
    void envoyer(String message, Membre auteur) {} // coordonne
}
class Membre {
    private final Salon salon;
    Membre(Salon s) { salon = s; }
    void dire(String m) { salon.envoyer(m, this); }
}
```

## Pièges courants

- Laisser les membres s'appeler directement : ils passent par l'objet central.
- Tout mettre dans le coordinateur : il devient un objet fourre-tout.

## À retenir

- Les participants ne connaissent que le centre.
- Le couplage entre participants diminue.
