---
mot: BLOCKER
titre: "Anomalie bloquante (blocker)"
niveau: 3
voir_aussi: [DEFECT, TRIAGE, QUALITY]
docs:
  - titre: "SonarSource – Documentation"
    url: https://docs.sonarsource.com/
defis:
  - affirmation: "Si tout est classé en blocker, les priorités perdent leur sens."
    reponse: vrai
    explication: "Le niveau doit rester rare."
    phrase: "Tout classer en blocker : plus rien n'est prioritaire."
  - affirmation: "Un blocker peut attendre tranquillement la version suivante."
    reponse: faux
    explication: "On ne livre pas avec."
    phrase: "Blocker : la livraison s'arrête."
---

## Définition

Un **blocker** est une anomalie de **gravité maximale** : on ne livre pas tant qu'elle est là. Sonar utilise ce niveau pour ses problèmes les plus graves, et les outils de tickets en ont souvent un équivalent.

## Analogie

Un pont coupé sur la seule route : personne ne passe tant qu'il n'est pas réparé.

## En pratique

```text
Titre     : Impossible de se connecter depuis la version 2.4
Gravité   : BLOCKER
Contexte  : tous les navigateurs, tous les comptes
Étapes    : ouvrir /login, saisir un compte valide, valider
Attendu   : page d'accueil
Obtenu    : erreur 500
Contournement : aucun
```

## Pièges courants

- Tout classer en blocker : plus rien n'est prioritaire.
- Déclarer un blocker sans étapes de reproduction.

## À retenir

- Blocker : la livraison s'arrête.
- La gravité se justifie par l'impact.
