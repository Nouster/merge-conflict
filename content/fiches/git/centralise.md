---
mot: "CENTRALISE"
titre: "Gestion de versions centralisée"
niveau: 1
voir_aussi: ["VERSIONNING", "SERVEUR", "DEPOT"]
docs:
  - titre: "Documentation Git – Gestion de versions centralisée"
    url: https://git-scm.com/docs/gitcvs-migration
defis:
  - affirmation: "Avec Git, seul le serveur détient l'historique."
    reponse: faux
    explication: "Chaque clone contient l'historique complet."
    phrase: "Croire que Git est centralisé parce qu'on utilise GitHub."
  - affirmation: "SVN est un système centralisé."
    reponse: vrai
    explication: "Centralisé : l'historique complet n'est que sur le serveur."
    phrase: "Centralisé : l'historique complet n'est que sur le serveur."
---

## Définition

Dans un système **centralisé**, **un seul serveur détient tout l'historique** ; chacun n'a qu'une copie de travail. Git, lui, est distribué.

## Analogie

Une bibliothèque unique : pour consulter les archives, il faut s'y rendre.

## En pratique

```bash
svn checkout https://exemple.org/depot
git clone https://exemple.org/depot.git
```

## Pièges courants

- Croire que Git est centralisé parce qu'on utilise GitHub.
- Penser qu'un système centralisé permet de valider sans réseau.

## À retenir

- Centralisé : l'historique complet n'est que sur le serveur.
- Git est distribué : chaque clone a tout.
