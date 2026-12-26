---
mot: "RENAMED"
titre: "renamed (git status)"
niveau: 1
voir_aussi: ["DELETED", "STATUS"]
docs:
  - titre: "Documentation Git – renamed (git status)"
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "Git stocke l'ordre de renommage dans chaque commit."
    reponse: faux
    explication: "Il le devine en comparant les contenus."
    phrase: "Croire que Git enregistre le renommage dans le commit."
  - affirmation: "`--follow` suit un fichier renommé."
    reponse: vrai
    explication: "Git déduit les renommages."
    phrase: "Git déduit les renommages."
---

## Définition

**`renamed`** signale un fichier suivi qui a **changé de nom** ; Git le **déduit de la ressemblance** des contenus.

## Analogie

Un paquet reconnu à son contenu malgré une nouvelle étiquette.

## En pratique

```bash
git mv ancien.txt nouveau.txt
git status
git log --follow nouveau.txt
```

## Pièges courants

- Croire que Git enregistre le renommage dans le commit.
- Renommer et réécrire le fichier d'un coup : Git ne le reconnaît plus.

## À retenir

- Git déduit les renommages.
- `git mv` renomme et prépare.
