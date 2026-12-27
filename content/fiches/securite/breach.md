---
mot: BREACH
titre: Violation de données
niveau: 2
voir_aussi: [VULNERABILITY, CNIL, RGPD]
docs:
  - titre: CNIL – Les violations de données personnelles
    url: https://www.cnil.fr/fr/les-violations-de-donnees-personnelles
defis:
  - affirmation: "Une faille découverte et non exploitée est déjà une violation de données."
    reponse: faux
    explication: "Il faut une atteinte réelle aux données."
    phrase: "La violation touche réellement des données."
  - affirmation: "Une violation de données personnelles peut devoir être notifiée en 72 heures."
    reponse: vrai
    explication: "C'est le délai prévu par le RGPD."
    phrase: "La CNIL doit être prévenue sous 72 heures si un risque existe."
---

## Définition

Une **violation de données** (breach) est la **perte, la divulgation ou la modification non autorisée** de données, par attaque ou par erreur.

## Analogie

La faille est la fenêtre mal fermée ; la violation, c'est quand quelqu'un est entré et a pris des dossiers.

## En pratique

```yaml
registre_violation:
  decouverte: constat daté par l'équipe
  donnees: [emails, noms]
  personnes_concernees: 1200
  notification_cnil: sous 72h
```

## Pièges courants

- Croire qu'un envoi par erreur au mauvais destinataire ne compte pas.

## À retenir

- La violation touche réellement des données.
- La CNIL doit être prévenue sous 72 heures si un risque existe.
- Des données ont réellement été exposées.
- Documenter, notifier, corriger.
