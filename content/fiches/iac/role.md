---
mot: ROLE
titre: Rôle
niveau: 2
voir_aussi: [PLAYBOOK, HANDLER, GALAXY, COLLECTION]
docs:
  - titre: Documentation d'Ansible – Les rôles
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html
defis:
  - affirmation: "Un rôle indique sur quelles machines s'exécuter."
    reponse: faux
    explication: "Ce choix revient au play : le rôle dit seulement comment installer ou régler une brique."
    phrase: "Le play choisit les machines, le rôle sait comment faire."
  - affirmation: "Les valeurs par défaut d'un rôle se rangent dans `defaults/`."
    reponse: vrai
    explication: "Elles restent faciles à surcharger depuis le playbook."
    phrase: "Écrire les réglages en dur dans `tasks/` : ils vont dans `defaults/` pour rester surchargeables."
---

## Définition

Un **rôle** est un **dossier à structure imposée** (`tasks/`, `handlers/`, `templates/`, `defaults/`…) qui regroupe tout ce qu'il faut pour installer une brique, par exemple nginx. Il se **réutilise** d'un playbook à l'autre, et le play choisit les machines.

## Analogie

Un meuble en kit : la même notice sert dans plusieurs pièces, mais c'est toi qui décides dans quelle pièce on le monte.

## En pratique

```yaml
- hosts: web
  roles:
    - nginx
    - { role: app, app_port: 8080 }
```

## Pièges courants

- Confondre rôle et playbook : le playbook choisit les machines, le rôle sait comment installer une brique.
- Écrire les réglages en dur dans `tasks/` : ils vont dans `defaults/` pour rester surchargeables.

## À retenir

- Un dossier à structure imposée : `tasks/`, `handlers/`, `templates/`, `defaults/`.
- Réutilisable d'un playbook à l'autre.
- Le play choisit les machines, le rôle sait comment faire.
