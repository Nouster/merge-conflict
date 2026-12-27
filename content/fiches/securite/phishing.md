---
mot: PHISHING
titre: "Hameçonnage"
niveau: 1
voir_aussi: [SMISHING, VISHING, LINK]
docs:
  - titre: Cybermalveillance – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Un message bien écrit et avec le bon logo est authentique."
    reponse: faux
    explication: "Tout cela se copie."
    phrase: "Le phishing imite un organisme pour voler un secret."
  - affirmation: "Ouvrir soi-même le site évite le piège du lien."
    reponse: vrai
    explication: "On ne dépend plus du message."
    phrase: "En cas de doute, on accède au service par son adresse habituelle."
---

## Définition

Le **phishing** (hameçonnage) est un **faux message qui imite un organisme de confiance** pour voler identifiants ou argent.

## Analogie

Un pêcheur qui agite un faux ver.

## En pratique

```yaml
indices:
  expediteur: domaine inhabituel
  ton: urgence ou menace
  lien: destination differente du texte
```

## Pièges courants

- Croire qu'un message sans faute est forcément vrai.
- Saisir ses identifiants après avoir cliqué sur le lien du message.

## À retenir

- Le phishing imite un organisme pour voler un secret.
- En cas de doute, on accède au service par son adresse habituelle.
