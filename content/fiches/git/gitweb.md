---
mot: GITWEB
titre: GitWeb
niveau: 3
voir_aussi: []
docs:
- titre: Documentation GitWeb
  url: https://git-scm.com/docs/gitweb
defis:
- affirmation: GitWeb permet de consulter un dépôt depuis un navigateur.
  reponse: vrai
  explication: GitWeb sert à lire les dépôts.
  phrase: GitWeb sert à lire les dépôts
- affirmation: GitWeb gère les issues et les pull requests d'une équipe.
  reponse: faux
  explication: GitWeb ne fait que montrer les dépôts.
  phrase: 'Y chercher issues et pull requests : GitWeb ne fait que montrer les dépôts.'
---

## Définition

GitWeb est l'**interface web de consultation fournie avec Git**. Elle permet de parcourir des dépôts dans un navigateur, sans les modifier.

## Analogie

La vitrine d'une boutique, où l'on regarde sans rien toucher.

## En pratique

```bash
# serveur web local sur le dépôt courant
git instaweb --start
# l'arrêter
git instaweb --stop
```

## Pièges courants

- Y chercher issues et pull requests : GitWeb ne fait que montrer les dépôts.
- Lancer git instaweb sans serveur web installé : il lui en faut un, lighttpd par défaut.

## À retenir

- GitWeb sert à lire les dépôts
- git instaweb le lance en local
