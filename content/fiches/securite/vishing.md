---
mot: VISHING
titre: Vishing
niveau: 1
voir_aussi: [HAMECONNAGE, SMISHING, USURPATION]
docs:
  - titre: Cybermalveillance.gouv.fr – Arnaque au faux conseiller bancaire
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/arnaque-faux-conseiller-bancaire
defis:
  - affirmation: "Si le numéro affiché est celui de la banque, l'appel vient d'elle."
    reponse: faux
    explication: "Le numéro affiché se falsifie."
    phrase: "Le numéro affiché lors d'un appel peut être falsifié."
  - affirmation: "Un vrai conseiller ne demande jamais un code de validation reçu par SMS."
    reponse: vrai
    explication: "Ce code sert à valider un paiement."
    phrase: "Un vrai conseiller ne demande jamais un code reçu par SMS."
---

## Définition

Le **vishing** est l'hameçonnage **par téléphone** : un faux conseiller bancaire, un faux support informatique. Le numéro affiché peut être **falsifié**. Il demande souvent un code reçu par SMS « pour annuler une opération » : ce code valide en réalité un paiement.

## Analogie

Un inconnu qui sonne à l'interphone en se disant pompier : on rappelle la caserne.

## En pratique

```yaml
# Fiche réflexe affichée à l'accueil d'une banque
appel_suspect:
  raccrocher: oui
  rappeler: numero_au_dos_de_la_carte   # pas le numéro affiché ni celui donné
  dicter_un_code_sms: jamais
```

## Pièges courants

- Dicter un code reçu par SMS à un « conseiller » qui appelle.
- Rester en ligne et rappeler sur le numéro qu'il donne.

## À retenir

- Le numéro affiché lors d'un appel peut être falsifié.
- Un vrai conseiller ne demande jamais un code reçu par SMS.
