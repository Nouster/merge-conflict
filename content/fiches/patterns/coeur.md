---
mot: COEUR
titre: Cœur du domaine
niveau: 3
voir_aussi: [HEXAGONALE, METIER, OIGNON]
docs:
  - titre: Alistair Cockburn – Hexagonal Architecture
    url: https://alistair.cockburn.us/hexagonal-architecture/
defis:
  - affirmation: "Le cœur du domaine peut importer les classes de la base de données."
    reponse: faux
    explication: "Il ne dépend de rien d'extérieur."
    phrase: "Le cœur ne dépend de rien d'extérieur."
  - affirmation: "Le cœur ne change pas si on remplace la base ou le framework web."
    reponse: vrai
    explication: "Seuls les adaptateurs changent."
    phrase: "Le cœur ne change pas si on remplace la base ou le framework."
---

## Définition

Le **cœur** de l'hexagone est le **domaine** : les objets et règles métier. Il **ne dépend de rien d'extérieur** (ni base, ni web, ni framework) ; ce sont les adaptateurs autour qui dépendent de lui.

## Analogie

Le moteur d'une voiture : on peut changer la carrosserie et les sièges, le moteur reste le même.

## En Java

```java
// Le cœur : du Java pur, aucun import technique
record Montant(long centimes) {
    Montant {
        if (centimes < 0) throw new IllegalArgumentException("montant négatif");
    }
    Montant plus(Montant autre) { return new Montant(centimes + autre.centimes); }
}
```

## Pièges courants

- Importer un framework ou une classe de base de données dans le cœur.
- Laisser le cœur vide et mettre les règles dans les adaptateurs.

## À retenir

- Le cœur ne dépend de rien d'extérieur.
- Le cœur ne change pas si on remplace la base ou le framework.
