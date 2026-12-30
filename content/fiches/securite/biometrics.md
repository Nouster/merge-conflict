---
mot: BIOMETRICS
titre: "Biométrie"
niveau: 1
voir_aussi: [MFA, PASSCODE, DEVICE]
docs:
  - titre: ANSSI – Authentification multifacteur et mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "On peut changer d'empreinte digitale comme de mot de passe."
    reponse: faux
    explication: "C'est impossible."
    phrase: "La biométrie est le facteur « ce que vous êtes »."
  - affirmation: "La donnée biométrique est particulièrement protégée par le RGPD."
    reponse: vrai
    explication: "C'est une donnée sensible."
    phrase: "Une empreinte compromise ne se remplace pas."
---

## Définition

La **biométrie** (*biometrics*) vérifie l'identité par le **corps** : empreinte, visage. Pratique, mais un trait physique ne se change pas s'il est copié.

## Analogie

Le portier qui vous reconnaît à votre visage.

## En pratique

```yaml
authentification:
  facteur: empreinte      # ce que vous êtes
  secours: code a 6 chiffres
  stockage: sur l'appareil uniquement
```

## Pièges courants

- Croire la biométrie infaillible.
- Envoyer des gabarits biométriques sur un serveur sans nécessité.

## À retenir

- La biométrie est le facteur « ce que vous êtes ».
- Une empreinte compromise ne se remplace pas.
