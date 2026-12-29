---
mot: SRP
titre: SRP
niveau: 2
voir_aussi: []
docs:
- titre: en.wikipedia.org
  url: https://en.wikipedia.org/wiki/Single-responsibility_principle
defis:
- affirmation: Une raison de changer.
  reponse: vrai
  explication: 'Le principe de responsabilité unique : un module ne répond qu''à un seul acteur, donc à une seule raison de changer..'
  phrase: Une raison de changer.
- affirmation: 'Bonne idée : comprendre « une seule méthode ».'
  reponse: faux
  explication: Il s'agit d'une seule raison de changer.
  phrase: 'Comprendre « une seule méthode » : il s''agit d''une seule raison de changer.'
---

## Définition

Le principe de **responsabilité unique** : un module ne répond qu'à un seul acteur, donc à une seule raison de changer.

## Analogie

Un cuisinier ne fait pas aussi la comptabilité.

## En Java

```java
class Facture {}
class FacturePdf {} // l'affichage à part
```

## Pièges courants

- Comprendre « une seule méthode » : il s'agit d'une seule raison de changer.
- Découper à l'excès : la logique se perd entre vingt classes.

## À retenir

- Une raison de changer.
- Le « S » de SOLID.
