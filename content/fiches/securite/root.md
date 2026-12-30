---
mot: ROOT
titre: "Compte root"
niveau: 1
voir_aussi: [ADMIN, SUDO, SSH]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "root est un compte aux droits limités."
    reponse: faux
    explication: "Il peut tout faire."
    phrase: "root a tous les droits sur la machine."
  - affirmation: "sudo permet de n'être privilégié que le temps d'une commande."
    reponse: vrai
    explication: "L'action est aussi journalisée."
    phrase: "On élève ses droits ponctuellement avec sudo."
---

## Définition

**root** est le **super-utilisateur** d'un système Unix : aucun droit ne lui est refusé. Une erreur ou un vol de ce compte touche toute la machine.

## Analogie

Le passe général qui ouvre toutes les portes du bâtiment.

## En pratique

```bash
# Voir son identifiant : root vaut 0
id -u
sudo id -u   # la commande seule est élevée
```

## Pièges courants

- Travailler en root en permanence.
- Autoriser la connexion SSH directe de root.

## À retenir

- root a tous les droits sur la machine.
- On élève ses droits ponctuellement avec sudo.
