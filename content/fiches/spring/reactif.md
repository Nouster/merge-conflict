---
mot: REACTIF
titre: Programmation réactive
niveau: 3
voir_aussi: [MONO, FLUX, WEBFLUX]
docs:
  - titre: Project Reactor – Introduction
    url: https://projectreactor.io/docs/core/release/reference/aboutDoc.html
defis:
  - affirmation: "La programmation réactive rend tout code plus rapide."
    reponse: faux
    explication: "Elle économise des threads, mais n'accélère pas le calcul."
    phrase: "Mélanger du code bloquant dans un pipeline réactif."
  - affirmation: "En réactif, rien ne s'exécute avant l'abonnement."
    reponse: vrai
    explication: "Le flux est déclaré, puis lancé à l'abonnement."
    phrase: "Non bloquant, par flux."
---

## Définition

La **programmation réactive** est un style **non bloquant, fondé sur des flux de données** : on décrit ce qui doit se passer quand une valeur arrive, plutôt que d'attendre. Elle gère la contre-pression.

## Analogie

Une chaîne de montage : chaque poste traite la pièce qui arrive, sans que le précédent attende.

## En Java

```java
Flux.just("a", "b")
    .map(String::toUpperCase)        // transformation déclarée, exécutée à l'abonnement
    .subscribe(System.out::println);
```

## Pièges courants

- Mélanger du code bloquant dans un pipeline réactif.
- Imaginer qu'il suffit de remplacer les types : il faut penser en flux.

## À retenir

- Non bloquant, par flux.
- Paresseux, avec contre-pression.
