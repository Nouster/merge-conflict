---
mot: BARE
titre: Dépôt nu
niveau: 2
voir_aussi: [REMOTE, MIRROR, SERVEUR, DOTGIT]
docs:
  - titre: Documentation Git – git init
    url: https://git-scm.com/docs/git-init
defis:
  - affirmation: "Un dépôt nu contient un dossier de travail avec les fichiers."
    reponse: faux
    explication: "Il n'a que le contenu de `.git` : aucun fichier à modifier."
    phrase: "Pousser vers un dépôt non nu sur la branche courante : Git refuse pour ne pas casser le dossier de travail."
  - affirmation: "On peut pousser vers un dépôt nu."
    reponse: vrai
    explication: "C'est ce que font GitHub et les serveurs : ils reçoivent, ils ne travaillent pas."
    phrase: "Le format des serveurs."
---

## Définition

Un **dépôt nu** (*bare*) n'a **pas de dossier de travail** : il ne contient que ce qui est dans `.git`. C'est le format d'un **serveur** : on y envoie, on n'y modifie rien.

## Analogie

Un entrepôt sans bureau : on dépose et on retire des colis, personne n'y travaille.

## En pratique

```bash
git init --bare serveur.git
git remote add origin ../serveur.git
git push origin main
```

## Pièges courants

- Pousser vers un dépôt non nu sur la branche courante : Git refuse pour ne pas casser le dossier de travail.
- Y chercher des fichiers : seul l'historique est stocké.

## À retenir

- Pas de dossier de travail.
- Le format des serveurs.
