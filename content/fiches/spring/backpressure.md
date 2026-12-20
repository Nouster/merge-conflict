---
mot: BACKPRESSURE
titre: Contre-pression
niveau: 3
voir_aussi: [FLUX, MONO, EXECUTOR]
docs:
  - titre: Project Reactor – Backpressure
    url: https://projectreactor.io/docs/core/release/reference/coreFeatures/flux.html
defis:
  - affirmation: "La contre-pression accélère le producteur quand le consommateur est lent."
    reponse: faux
    explication: "Elle le ralentit, à la demande du consommateur."
    phrase: "L'ignorer : un producteur rapide sature la mémoire d'un consommateur lent."
  - affirmation: "`request(n)` dit combien d'éléments l'abonné peut traiter."
    reponse: vrai
    explication: "C'est le principe de la contre-pression."
    phrase: "Le consommateur règle le débit."
---

## Définition

La **contre-pression** (backpressure) est le mécanisme par lequel un **consommateur lent demande au producteur de ralentir** : l'abonné annonce combien d'éléments il peut traiter avec `request(n)`.

## Analogie

Un tuyau d'arrosage : si le seau déborde, on baisse le débit au robinet.

## En Java

```java
Flux.range(1, 1000)
    .limitRate(50)                 // le consommateur demande 50 éléments à la fois
    .subscribe(System.out::println);
```

## Pièges courants

- L'ignorer : un producteur rapide sature la mémoire d'un consommateur lent.
- Croire qu'elle existe sans contrat : le producteur doit la respecter.

## À retenir

- Le consommateur règle le débit.
- `request(n)` : combien il peut traiter.
