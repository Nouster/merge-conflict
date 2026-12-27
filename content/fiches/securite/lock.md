---
mot: LOCK
titre: "Verrouillage"
niveau: 1
voir_aussi: [PASSCODE, DEVICE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Dans un bureau, verrouiller sa session est inutile."
    reponse: faux
    explication: "Un visiteur ou un collègue peut agir à votre nom."
    phrase: "On verrouille sa session dès qu'on s'éloigne."
  - affirmation: "Un délai court de verrouillage automatique limite les oublis."
    reponse: vrai
    explication: "Il protège même quand on y pense pas."
    phrase: "Le verrouillage automatique doit se déclencher après quelques minutes."
---

## Définition

**Lock** signifie **verrouiller** : bloquer l'écran ou l'appareil tant que l'utilisateur ne s'est pas de nouveau authentifié. Cela protège les sessions laissées ouvertes.

## Analogie

Fermer sa porte à clé même pour descendre chercher le courrier.

## En pratique

```bash
# Verrouiller la session sous Linux (systemd)
loginctl lock-session
```

## Pièges courants

- Se fier à la mise en veille sans demande de mot de passe au réveil.
- Choisir un délai de verrouillage d'une heure.

## À retenir

- On verrouille sa session dès qu'on s'éloigne.
- Le verrouillage automatique doit se déclencher après quelques minutes.
