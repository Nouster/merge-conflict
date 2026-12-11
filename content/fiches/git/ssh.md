---
mot: SSH
titre: SSH
niveau: 1
voir_aussi: [HTTPS, TOKEN, DISTANT, SERVEUR]
docs:
  - titre: GitHub – Se connecter avec SSH
    url: https://docs.github.com/fr/authentication/connecting-to-github-with-ssh
defis:
  - affirmation: "La clé privée SSH se dépose sur GitHub."
    reponse: faux
    explication: "C'est la clé publique qu'on dépose ; la privée ne quitte jamais ta machine."
    phrase: "Partager la clé privée : n'importe qui peut alors se faire passer pour toi."
  - affirmation: "Une adresse SSH commence par `git@`."
    reponse: vrai
    explication: "Par exemple `git@github.com:equipe/projet.git`."
    phrase: "Adresse en `git@...`."
---

## Définition

**SSH** est un protocole sécurisé qui permet de **parler au dépôt distant avec une paire de clés**, sans taper de mot de passe à chaque `push`. On dépose la **clé publique** sur le serveur.

## Analogie

Une serrure et sa clé : on laisse la serrure à la porte, on garde la clé sur soi.

## En pratique

```bash
ssh-keygen -t ed25519 -C "ada@exemple.fr"     # crée la paire de clés
cat ~/.ssh/id_ed25519.pub                    # la clé publique à copier sur GitHub
git clone git@github.com:equipe/projet.git
```

## Pièges courants

- Partager la clé privée : n'importe qui peut alors se faire passer pour toi.
- Mélanger les deux adresses dans un même dépôt : `git remote -v` dit laquelle est utilisée.

## À retenir

- Clé publique sur le serveur, privée chez toi.
- Adresse en `git@...`.
