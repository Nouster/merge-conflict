---
mot: PASSCODE
titre: "Code de déverrouillage"
niveau: 1
voir_aussi: [LOCK, PHONE, BIOMETRICS]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Une date de naissance fait un bon code."
    reponse: faux
    explication: "Elle est facile à trouver."
    phrase: "Un code d'au moins six chiffres non évidents protège mieux."
  - affirmation: "Six chiffres offrent cent fois plus de combinaisons que quatre."
    reponse: vrai
    explication: "Un million contre dix mille."
    phrase: "La limite d'essais rend le code difficile à deviner."
---

## Définition

Un **passcode** est un **code, souvent numérique, qui déverrouille un appareil**. L'appareil limite les essais, ce qui permet un secret plus court qu'un mot de passe en ligne.

## Analogie

Le code d'une carte bancaire : court, mais bloqué après trop d'erreurs.

## En pratique

```yaml
appareil:
  code_longueur_min: 6
  effacement_apres_essais: 10
  verrouillage_auto_secondes: 60
```

## Pièges courants

- Choisir 123456 ou sa date de naissance.
- Taper son code à la vue de tous dans les transports.

## À retenir

- Un code d'au moins six chiffres non évidents protège mieux.
- La limite d'essais rend le code difficile à deviner.
