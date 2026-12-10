---
mot: COMPTE
titre: Compte
niveau: 1
voir_aussi: [MODULE, BECOME, HOTE]
docs:
  - titre: Documentation d'Ansible – ansible.builtin.user
    url: https://docs.ansible.com/ansible/latest/collections/ansible/builtin/user_module.html
defis:
  - affirmation: "Un compte créé par Ansible doit avoir un mot de passe en clair dans le playbook."
    reponse: faux
    explication: "On passe un hash ou une clé SSH."
    phrase: "Écrire un mot de passe en clair dans le playbook au lieu d'un hash ou d'une clé SSH."
  - affirmation: "Dans le cloud aussi, on parle de compte : l'espace isolé et facturé d'une équipe."
    reponse: vrai
    explication: "Même mot, autre échelle."
    phrase: "Dans le cloud, un compte isole et facture les ressources d'une équipe."
---

## Définition

Un **compte** donne une identité : sur un serveur, c'est un **utilisateur** Linux, que le module `user` crée ou retire. Chez un fournisseur cloud, c'est l'**espace** où vivent les ressources d'une équipe, avec sa facture et ses droits.

## Analogie

Un badge d'accès : il dit qui tu es et quelles portes tu peux ouvrir.

## En pratique

```yaml
- name: Léa a un compte
  ansible.builtin.user:
    name: lea
    groups: sudo
    append: true
```

## Pièges courants

- Écrire un mot de passe en clair dans le playbook au lieu d'un hash ou d'une clé SSH.
- Oublier `append: true` : l'utilisateur perd ses autres groupes.

## À retenir

- Le module `user` crée et retire les comptes Linux.
- Dans le cloud, un compte isole et facture les ressources d'une équipe.
