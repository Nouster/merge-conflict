---
mot: LAZY
titre: LAZY
niveau: 3
voir_aussi: ["ORM", "FETCH", "JOIN"]
docs:
  - titre: "Spécification Jakarta Persistence"
    url: https://jakarta.ee/specifications/persistence/3.1/
defis:
  - affirmation: "Avec `FetchType.LAZY`, les données liées sont toujours chargées dès la lecture de l'entité."
    reponse: faux
    explication: "Le chargement LAZY ne vient que lorsqu'on accède à la donnée liée."
    phrase: "Avec `LAZY`, les données liées ne sont chargées qu'au premier accès."
  - affirmation: "Une boucle qui touche chaque élément peut déclencher une requête par ligne."
    reponse: vrai
    explication: "C'est le problème N+1 : une requête pour la liste, puis une par élément."
    phrase: "Une boucle qui touche chaque élément déclenche une requête par ligne (problème N+1)."
---

## Définition

Le **chargement paresseux** (`FetchType.LAZY`, en Java/JPA) **ne charge les données liées qu'au premier accès**. Une relation `LAZY` n'est donc lue qu'au besoin.

## Analogie

Le menu d'un restaurant : on ne commande le dessert que si on le demande.

## En pratique

```text
@OneToMany(fetch = FetchType.LAZY)   // les commandes ne sont chargées qu'à l'accès
List<Commande> commandes;
```

## Pièges courants

- Accéder à la liste en dehors de la session ORM : Hibernate lève une `LazyInitializationException`.
- Parcourir une liste de 100 clients en lisant leurs commandes : une requête par client (N+1).

## À retenir

- Avec `LAZY`, les données liées ne sont chargées qu'au premier accès.
- Une boucle qui touche chaque élément déclenche une requête par ligne (problème N+1).
- `LAZY` = chargé à la demande.
- Attention au problème N+1.
