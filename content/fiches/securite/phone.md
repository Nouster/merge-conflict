---
mot: PHONE
titre: "Téléphone"
niveau: 1
voir_aussi: [DEVICE, SMS, VISHING]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
  - titre: Cybermalveillance – Faux conseiller bancaire
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/arnaque-faux-conseiller-bancaire
defis:
  - affirmation: "Si le numéro de ma banque s'affiche, l'appel vient d'elle."
    reponse: faux
    explication: "Le numéro peut être usurpé."
    phrase: "Un téléphone se protège par un code et des mises à jour."
  - affirmation: "En cas de doute, on raccroche et on rappelle soi-même."
    reponse: vrai
    explication: "On contrôle alors le numéro composé."
    phrase: "Le numéro affiché d'un appelant peut être falsifié."
---

## Définition

Le **phone** (téléphone) reçoit codes de vérification, courriels et appels : **c'est une clé de votre vie numérique**, à verrouiller et mettre à jour.

## Analogie

Un porte-clés qui contiendrait aussi le portefeuille.

## En pratique

```yaml
telephone:
  code: 6 chiffres
  effacement_a_distance: active
  apps: boutique officielle uniquement
```

## Pièges courants

- Installer des applications hors des boutiques officielles.
- Croire le numéro affiché lors d'un appel.

## À retenir

- Un téléphone se protège par un code et des mises à jour.
- Le numéro affiché d'un appelant peut être falsifié.
