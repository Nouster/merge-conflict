---
mot: OTP
titre: "Code à usage unique"
niveau: 1
voir_aussi: [MFA, SMS, TOKEN]
docs:
  - titre: ANSSI – Authentification multifacteur et mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "Un OTP peut être réutilisé toute la journée."
    reponse: faux
    explication: "Il est à usage unique et de courte durée."
    phrase: "Un OTP ne sert qu'une fois et expire vite."
  - affirmation: "Un code saisi sur un faux site peut être rejoué aussitôt par l'attaquant."
    reponse: vrai
    explication: "Les passkeys résistent mieux à ce piège."
    phrase: "Un faux site peut relayer un OTP : on vérifie toujours l'adresse."
---

## Définition

Un **OTP** (one-time password) est un **code valable une seule fois**, souvent quelques dizaines de secondes. Même intercepté, il devient vite inutile.

## Analogie

Un ticket de cinéma : poinçonné, il ne resservira pas.

## En pratique

```bash
# Générer un code TOTP à partir d'un secret d'exemple
oathtool --totp --base32 JBSWY3DPEHPK3PXP
```

## Pièges courants

- Croire qu'un code à usage unique protège d'un faux site qui le relaie en direct.
- Perdre son téléphone sans avoir gardé de codes de secours.

## À retenir

- Un OTP ne sert qu'une fois et expire vite.
- Un faux site peut relayer un OTP : on vérifie toujours l'adresse.
