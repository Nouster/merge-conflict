---
mot: VARSFILES
titre: vars_files
niveau: 2
voir_aussi: [VARS, VAULT, PRECEDENCE]
docs:
  - titre: Documentation d'Ansible – Variables dans des fichiers inclus
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_variables.html#defining-variables-in-included-files-and-roles
defis:
  - affirmation: "vars_files ne peut charger qu'un seul fichier."
    reponse: faux
    explication: "Il accepte une liste."
    phrase: "Donner un chemin relatif au mauvais dossier : il part de celui du playbook."
  - affirmation: "vars_files sert souvent à charger un fichier chiffré avec Vault."
    reponse: vrai
    explication: "Les secrets à part."
    phrase: "On y range souvent les secrets chiffrés."
---

## Définition

`vars_files` charge des **variables depuis des fichiers** YAML au niveau d'un play. On s'en sert pour séparer les secrets (souvent chiffrés avec Vault) ou des réglages partagés par plusieurs playbooks.

## Analogie

Joindre une annexe à un contrat au lieu de tout recopier dedans.

## En pratique

```yaml
- name: Déployer la base
  hosts: db
  vars_files:
    - vars/commun.yml
    - vars/secrets.vault.yml
  tasks:
    - name: Vérifier
      ansible.builtin.ping:
```

## Pièges courants

- Donner un chemin relatif au mauvais dossier : il part de celui du playbook.
- Committer le fichier de secrets sans le chiffrer.

## À retenir

- vars_files charge une liste de fichiers de variables.
- On y range souvent les secrets chiffrés.
