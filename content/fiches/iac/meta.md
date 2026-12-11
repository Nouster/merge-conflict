---
mot: META
titre: Dossier meta
niveau: 2
voir_aussi: [ROLE, GALAXY, REQUIREMENTS]
docs:
  - titre: Documentation d'Ansible – Dépendances de rôles
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html#using-role-dependencies
defis:
  - affirmation: "Le dossier meta contient les tâches du rôle."
    reponse: faux
    explication: "Il décrit le rôle."
    phrase: "Empiler les dépendances : un rôle tire dix autres rôles sans qu'on le voie."
  - affirmation: "Les dépendances listées dans meta sont jouées avant le rôle."
    reponse: vrai
    explication: "Automatiquement."
    phrase: "Les dépendances sont jouées avant le rôle."
---

## Définition

Le dossier **meta** d'un rôle le **décrit** : auteur, licence, plateformes compatibles et **dépendances**. Les rôles listés dans `dependencies` sont joués automatiquement avant lui.

## Analogie

L'étiquette d'un produit : fabricant, compatibilité, piles nécessaires.

## En pratique

```yaml
# roles/appli/meta/main.yml
galaxy_info:
  author: equipe-infra
  license: MIT
  min_ansible_version: "2.15"
dependencies:
  - role: nginx
```

## Pièges courants

- Empiler les dépendances : un rôle tire dix autres rôles sans qu'on le voie.
- Oublier `galaxy_info` avant de publier sur Galaxy.

## À retenir

- meta décrit le rôle et ses dépendances.
- Les dépendances sont jouées avant le rôle.
