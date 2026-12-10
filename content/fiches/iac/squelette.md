---
mot: SQUELETTE
titre: Squelette de rôle
niveau: 2
voir_aussi: [ROLE, GALAXY, TASKS]
docs:
  - titre: Documentation d'Ansible – ansible-galaxy role init
    url: https://docs.ansible.com/ansible/latest/cli/ansible-galaxy.html#role-init
defis:
  - affirmation: "ansible-galaxy role init télécharge un rôle existant."
    reponse: faux
    explication: "Il crée une structure vide."
    phrase: "Garder tous les dossiers vides : on supprime ceux qui ne servent pas."
  - affirmation: "Le squelette contient tasks, handlers, defaults, vars, templates, files et meta."
    reponse: vrai
    explication: "Les dossiers standard."
    phrase: "Chaque rôle est rangé de la même façon."
---

## Définition

Le **squelette** d'un rôle est sa **structure de dossiers vide** : tasks, handlers, defaults, vars, templates, files, meta. `ansible-galaxy role init` la crée d'un coup, pour que chaque rôle soit rangé de la même façon.

## Analogie

Les fondations et les murs d'une maison, avant les meubles.

## En pratique

```bash
ansible-galaxy role init roles/nginx
ls roles/nginx
```

## Pièges courants

- Garder tous les dossiers vides : on supprime ceux qui ne servent pas.
- Inventer sa propre structure : les autres ne s'y retrouvent plus.

## À retenir

- init crée la structure vide d'un rôle.
- Chaque rôle est rangé de la même façon.
