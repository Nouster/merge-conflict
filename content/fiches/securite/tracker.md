---
mot: TRACKER
titre: "Traceur"
niveau: 1
voir_aussi: [COOKIE, PRIVACY, CONSENT]
docs:
  - titre: CNIL – Les grands principes de la protection des données
    url: https://www.cnil.fr/fr/passer-laction/les-grands-principes-de-la-protection-des-donnees
defis:
  - affirmation: "Sans cookie, aucun suivi n'est possible."
    reponse: faux
    explication: "Des pixels ou des empreintes de navigateur le permettent aussi."
    phrase: "Un traceur suit l'activité d'un site à l'autre."
  - affirmation: "Refuser les traceurs doit être aussi simple que les accepter."
    reponse: vrai
    explication: "C'est la position de la CNIL."
    phrase: "Un traceur publicitaire exige un consentement."
---

## Définition

Un **tracker** (traceur) est un **élément qui suit un internaute** : cookie, script, image invisible. Sur la plupart des sites, il faut un consentement avant de l'activer.

## Analogie

Quelqu'un qui vous suit de boutique en boutique en prenant des notes.

## En pratique

```html
<img src="https://stats.exemple.com/pixel.gif" width="1" height="1" alt="">
```

## Pièges courants

- Croire qu'un traceur est forcément un cookie.
- Accepter tout par réflexe.

## À retenir

- Un traceur suit l'activité d'un site à l'autre.
- Un traceur publicitaire exige un consentement.
