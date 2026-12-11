---
mot: TOKEN
titre: Jeton d'accès
niveau: 1
voir_aussi: [HTTPS, SSH, SERVEUR, HOTE]
docs:
  - titre: GitHub – Jetons d'accès personnels
    url: https://docs.github.com/fr/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
defis:
  - affirmation: "On peut relire un jeton à tout moment sur GitHub."
    reponse: faux
    explication: "Il n'est affiché qu'une fois : il faut le copier tout de suite."
    phrase: "Le valider dans un fichier du dépôt : il devient public, même si on le retire ensuite."
  - affirmation: "Un jeton qui fuit doit être révoqué aussitôt."
    reponse: vrai
    explication: "On en crée un nouveau, avec le moins de droits possible."
    phrase: "Secret, limité, révocable."
---

## Définition

Un **jeton d'accès** (*token*) est une **chaîne secrète** qui remplace le mot de passe pour `git push` en HTTPS. On lui donne une **durée** et des **droits limités**.

## Analogie

Un badge temporaire : il ouvre certaines portes, pour un temps, et se désactive en cas de perte.

## En pratique

```bash
git clone https://github.com/equipe/projet.git
git push        # demande : Username puis Password (coller le jeton ici)
```

## Pièges courants

- Le valider dans un fichier du dépôt : il devient public, même si on le retire ensuite.
- Lui donner tous les droits : s'il fuit, tout est accessible.

## À retenir

- Secret, limité, révocable.
- Jamais dans un dépôt.
