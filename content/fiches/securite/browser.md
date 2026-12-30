---
mot: BROWSER
titre: "Navigateur"
niveau: 1
voir_aussi: [HTTP, COOKIE, UPDATE]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Une alerte de certificat du navigateur peut toujours être ignorée."
    reponse: faux
    explication: "Elle peut signaler un site usurpé ou une écoute."
    phrase: "Le navigateur exécute du code distant et doit être à jour."
  - affirmation: "Une extension aux larges permissions peut lire les pages visitées."
    reponse: vrai
    explication: "D'où l'intérêt d'en limiter le nombre."
    phrase: "Une extension peut lire tout ce que vous voyez sur les pages."
---

## Définition

Un **browser** (navigateur) est le logiciel qui **demande, affiche et exécute les pages web**. Comme il exécute du code venu d'Internet, il doit rester à jour.

## Analogie

Un guichet par lequel passent tous les courriers venus du monde entier.

## En pratique

```bash
# Voir ce qu'un navigateur reçoit avant affichage
curl -sI https://www.exemple.fr
```

## Pièges courants

- Installer des extensions sans regarder leurs permissions.
- Cliquer sur « continuer quand même » après une alerte de certificat.

## À retenir

- Le navigateur exécute du code distant et doit être à jour.
- Une extension peut lire tout ce que vous voyez sur les pages.
