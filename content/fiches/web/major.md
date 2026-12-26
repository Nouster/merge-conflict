---
mot: "MAJOR"
titre: "Version majeure"
niveau: 2
voir_aussi: [MINOR, TOTAL]
docs:
  - titre: Documentation officielle
    url: https://semver.org/
defis:
  - reponse: vrai
    affirmation: "Quand le majeur vaut 0, l'API est en développement et peut changer sans préavis."
    explication: "SemVer réserve le numéro majeur aux changements incompatibles."
    phrase: "Quand le majeur vaut 0, l'API est en développement et peut changer sans préavis."
  - reponse: faux
    affirmation: "Un correctif de bug doit augmenter le numéro majeur."
    explication: "Un correctif augmente le troisième numéro, le correctif."
    phrase: "Ne pas confondre majeur et mineur : ajouter une fonctionnalité compatible ne fait pas passer au numéro majeur."
---

## Définition

En versionnement sémantique, le numéro **majeur** (X dans X.Y.Z) n'augmente que pour une rupture incompatible avec les versions précédentes. Une API versionnée en `/v2` suit la même logique.

## Analogie

C'est un changement de prise électrique : les anciens appareils ne se branchent plus sans adaptateur.

## En pratique

```text
2.4.1 -> 3.0.0 (rupture incompatible)
2.4.1 -> 2.5.0 (ajout compatible)
```

## Pièges courants

- Ne pas confondre majeur et mineur : ajouter une fonctionnalité compatible ne fait pas passer au numéro majeur.
- Passer en majeur ne suffit pas à prévenir les clients : il faut aussi documenter la rupture.

## À retenir

- Un changement incompatible impose une nouvelle version majeure.
- Quand le majeur vaut 0, l'API est en développement et peut changer sans préavis.
