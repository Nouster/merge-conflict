---
mot: STABLE
titre: Version stable
niveau: 2
voir_aussi: [RELEASE, BETA]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - reponse: vrai
    affirmation: "Une version stable ne casse pas les clients sans annonce."
    explication: "Elle s'appuie sur une compatibilité garantie."
    phrase: "Une version stable ne casse pas les clients sans annonce."
  - reponse: faux
    affirmation: "Une version 0.x est garantie stable par le versionnage sémantique."
    explication: "Une version 0.x peut changer à tout moment, même sans changement majeur annoncé."
    phrase: "Une version 0.x peut changer à tout moment, même sans changement majeur annoncé."
---

## Définition

Une version **stable** est une version sur laquelle les clients peuvent compter : elle ne casse pas les usages existants sans annonce. Le versionnage sémantique n'offre cette garantie qu'à partir de la version 1.0.0.

## Analogie

C'est un pont homologué : on sait qu'il porte la charge, sans le tester chaque jour.

## En pratique

```text
v0.4.0   (instable, changements possibles)
v1.0.0   (stable, compatibilité garantie)
```

## Pièges courants

- Une version 0.x peut changer à tout moment, même sans changement majeur annoncé.
- Une version stable n'est pas pour autant exempte de bogues.

## À retenir

- Une version stable ne casse pas les clients sans annonce.
- En versionnage sémantique, la garantie de compatibilité commence à 1.0.0.
