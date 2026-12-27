---
mot: DOWNTIME
titre: "Indisponibilité"
niveau: 2
voir_aussi: [SERVER, TLS, DEV]
docs:
  - titre: "Google SRE – Indisponibilité"
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "L'indisponibilité se mesure."
    reponse: vrai
    explication: "Il a un coût."
    phrase: "Temps sans service."
  - affirmation: "Une maintenance annoncée ne compte pas pour l'utilisateur."
    reponse: faux
    explication: "Sans mesure, on ignore sa vraie durée."
    phrase: "Une maintenance annoncée reste du temps perdu pour l'utilisateur."
---

## Définition

Le **downtime** est le temps pendant lequel le service ne répond pas. Il a un coût.

## Analogie

Le rideau baissé d'un magasin.

## En pratique

```text
99,9 % par mois, soit environ 43 minutes d'arrêt
```

## Pièges courants

- Une maintenance annoncée reste du temps perdu pour l'utilisateur.
- Sans mesure, on ignore sa vraie durée.

## À retenir

- Temps sans service.
- Se mesure.
