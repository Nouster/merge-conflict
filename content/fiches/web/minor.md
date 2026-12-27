---
mot: "MINOR"
titre: "Version mineure"
niveau: 2
voir_aussi: [MAJOR, TOTAL]
docs:
  - titre: Documentation officielle
    url: https://semver.org/
defis:
  - reponse: vrai
    affirmation: "Le numéro correctif revient à zéro quand le mineur augmente."
    explication: "SemVer : un ajout compatible augmente le mineur et remet le correctif à zéro."
    phrase: "Le numéro correctif revient à zéro quand le mineur augmente."
  - reponse: faux
    affirmation: "Ajouter une fonctionnalité compatible impose de passer le numéro majeur."
    explication: "Une fonctionnalité compatible reste dans la même version majeure."
    phrase: "Ne pas confondre mineur et majeur : une fonctionnalité compatible reste dans la même version majeure."
---

## Définition

En versionnement sémantique, le numéro **mineur** (Y dans X.Y.Z) augmente pour un ajout de fonctionnalité compatible avec la version précédente. Le numéro correctif revient alors à zéro.

## Analogie

C'est ajouter une pièce à un meuble sans toucher aux autres : les anciens assemblages restent valables.

## En pratique

```text
2.4.1 -> 2.5.0 (fonctionnalité compatible)
2.5.0 -> 2.5.1 (correctif)
```

## Pièges courants

- Ne pas confondre mineur et majeur : une fonctionnalité compatible reste dans la même version majeure.
- Passer de 2.4.1 à 2.5.0 n'indique pas une rupture pour les clients existants.

## À retenir

- Le numéro mineur augmente pour un ajout compatible.
- Le numéro correctif revient à zéro quand le mineur augmente.
