---
mot: SUDO
titre: sudo
niveau: 1
voir_aussi: [ROLE, AUTHENTIFIER]
docs:
  - titre: Documentation Ubuntu – sudo
    url: https://help.ubuntu.com/community/RootSudo
defis:
  - affirmation: "Lancer tout le projet avec sudo évite les problèmes et n'a pas de conséquence."
    reponse: faux
    explication: "Une faille dans le projet donnerait alors tous les droits sur la machine."
    phrase: "Tout lancer avec `sudo` pour éviter une erreur de droits : une faille dans le programme donne alors tous les droits."
  - affirmation: "Chaque usage de sudo est journalisé."
    reponse: vrai
    explication: "On sait qui a fait quoi en administrateur."
    phrase: "Chaque usage est journalisé."
---

## Définition

**sudo** lance **une seule commande** avec les droits d'administrateur (root), après avoir vérifié ton mot de passe. Le reste du temps, tu travailles avec des droits limités, et chaque usage est **journalisé**.

## Analogie

Demander la clé de la réserve au gardien pour une course précise, au lieu de garder le trousseau en poche toute la journée.

## En pratique

```bash
# Droits d'administrateur pour cette commande seulement
sudo apt install nginx
# Qui a utilisé sudo récemment ?
sudo grep sudo /var/log/auth.log | tail -n 3
```

## Pièges courants

- Tout lancer avec `sudo` pour éviter une erreur de droits : une faille dans le programme donne alors tous les droits.
- Partager le mot de passe root entre collègues : on ne sait plus qui a fait quoi.

## À retenir

- Les droits d'administrateur pour une seule commande.
- Chaque usage est journalisé.
