---
mot: HAMECONNAGE
titre: Hameçonnage
niveau: 1
voir_aussi: [USURPATION, SIGNALER, PASSKEY]
docs:
  - titre: Cybermalveillance.gouv.fr – Hameçonnage
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Un message d'hameçonnage est toujours plein de fautes."
    reponse: faux
    explication: "Les plus réussis sont impeccables."
    phrase: "Les messages d'hameçonnage les plus réussis n'ont aucune faute."
  - affirmation: "L'hameçonnage cherche à te faire agir : cliquer, payer, donner un code."
    reponse: vrai
    explication: "Le message est seulement l'appât."
    phrase: "L'hameçonnage cherche à te faire agir : cliquer, payer, donner un code."
---

## Définition

L'**hameçonnage** (phishing) est un faux message qui **imite** une banque, une administration ou un collègue pour te faire **agir** : cliquer, saisir tes identifiants, payer, donner un code. Les plus réussis n'ont aucune faute et reprennent les logos officiels.

## Analogie

Un pêcheur qui lance un appât ressemblant à une vraie proie.

## En pratique

```bash
# Lire les en-têtes d'un courriel suspect : la vraie origine se trouve là
grep -iE "^(From|Return-Path|Received|Authentication-Results):" message.eml
```

## Pièges courants

- Se fier au logo et à l'orthographe pour juger un message.
- Cliquer sur le lien « pour vérifier » au lieu d'aller soi-même sur le site officiel.

## À retenir

- Les messages d'hameçonnage les plus réussis n'ont aucune faute.
- L'hameçonnage cherche à te faire agir : cliquer, payer, donner un code.
