---
mot: DEPLOYKEY
titre: Clé de déploiement
niveau: 3
voir_aussi: [CLE, SSH, SERVEUR, TOKEN]
docs:
  - titre: GitHub – Clés de déploiement
    url: https://docs.github.com/fr/authentication/connecting-to-github-with-ssh/managing-deploy-keys
defis:
  - affirmation: "Une clé de déploiement donne accès à tous les dépôts du compte."
    reponse: faux
    explication: "Elle n'ouvre l'accès qu'à un seul dépôt."
    phrase: "Réutiliser la même clé pour plusieurs dépôts : GitHub refuse, une par dépôt."
  - affirmation: "Une clé de déploiement est en lecture seule par défaut."
    reponse: vrai
    explication: "On ne lui donne l'écriture que si c'est nécessaire."
    phrase: "Lecture seule par défaut."
---

## Définition

Une **clé de déploiement** est une **clé SSH rattachée à un seul dépôt**, utilisée par un serveur ou une CI pour **cloner** (ou pousser) sans passer par un compte personnel. Si elle fuit, seul **ce dépôt** est concerné.

## Analogie

Un badge d'accès à une seule salle, plutôt qu'au bâtiment entier.

## En pratique

```bash
ssh-keygen -t ed25519 -f deploy_key -N ""      # génère la paire sur le serveur
# la clé publique (deploy_key.pub) est ajoutée dans les réglages du dépôt
GIT_SSH_COMMAND="ssh -i deploy_key" git clone git@github.com:equipe/projet.git
```

## Pièges courants

- Réutiliser la même clé pour plusieurs dépôts : GitHub refuse, une par dépôt.
- Lui donner l'écriture sans nécessité : une fuite devient bien plus grave.

## À retenir

- Un dépôt, une clé.
- Lecture seule par défaut.
