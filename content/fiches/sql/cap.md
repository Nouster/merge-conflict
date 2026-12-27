---
mot: CAP
titre: CAP
niveau: 3
voir_aussi: ["REPLICATION", "NODE", "CONCURRENCY"]
docs:
  - titre: "Wikipédia – Théorème CAP"
    url: https://en.wikipedia.org/wiki/CAP_theorem
defis:
  - affirmation: "Le théorème CAP impose de choisir entre les trois propriétés à tout moment, même sans panne réseau."
    reponse: faux
    explication: "Le choix ne s'impose qu'en cas de partition réseau : sans coupure, les trois peuvent coexister."
    phrase: "Le choix ne s'impose qu'en cas de coupure réseau."
  - affirmation: "En cas de coupure réseau, un système doit choisir entre cohérence et disponibilité."
    reponse: vrai
    explication: "La tolérance au partitionnement (P) est incontournable sur un réseau réel."
    phrase: "Une coupure réseau force à choisir entre cohérence et disponibilité."
---

## Définition

**CAP** : **Consistency** (cohérence), **Availability** (disponibilité), **Partition tolerance** (tolérance au partitionnement). Quand le réseau coupe entre deux serveurs, on ne garde que deux des trois : la cohérence ou la disponibilité.

## Analogie

Deux guichets reliés par un téléphone coupé : soit l'un attend l'autre pour être sûr, soit chacun répond seul et peut se contredire.

## En pratique

```text
Réseau coupé entre deux serveurs :
  C (cohérence)      : refuser la lecture plutôt que lire une donnée périmée
  A (disponibilité)  : répondre tout de suite, quitte à donner une donnée périmée
```

## Pièges courants

- Penser que P est optionnel : sur un réseau réel la coupure arrive, donc on arbitre entre C et A.
- Croire que le choix se fait une fois pour toutes : il dépend de chaque opération.

## À retenir

- Le choix ne s'impose qu'en cas de coupure réseau.
- Une coupure réseau force à choisir entre cohérence et disponibilité.
- Pendant une coupure, il faut choisir C ou A.
- P est inévitable sur un réseau réel.
