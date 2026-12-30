---
mot: ENTITY
titre: Entité (Entity)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Entité (Entity)
  url: https://martinfowler.com/bliki/EvansClassification.html
defis:
- affirmation: Deux entités de même nom mais d'identifiants différents sont distinctes.
  reponse: vrai
  explication: L'identité prime sur les attributs.
  phrase: L'identité prime sur les attributs.
- affirmation: Deux entités sont identiques dès que tous leurs attributs visibles sont égaux.
  reponse: faux
  explication: C'est l'identifiant qui les distingue.
  phrase: 'Comparer deux entités par leurs attributs : c''est l''identifiant qui les distingue.'
---

## Définition

Objet du métier défini par **une identité stable plutôt que par ses valeurs**. On peut ainsi le suivre alors que ses attributs changent.

## Analogie

Une personne qui déménage et change de coiffure reste la même personne.

## En Java

```java
import java.util.*;
class Client {
    private final UUID id = UUID.randomUUID(); // identité stable
    String nom;
    @Override public boolean equals(Object o) {
        return o instanceof Client c && id.equals(c.id);
    }
    @Override public int hashCode() { return id.hashCode(); }
}
```

## Pièges courants

- Comparer deux entités par leurs attributs : c'est l'identifiant qui les distingue.
- Laisser l'identifiant modifiable : il doit rester fixe toute la vie de l'objet.

## À retenir

- L'identité prime sur les attributs.
- Un objet-valeur, lui, se compare par son contenu.
