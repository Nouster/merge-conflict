---
mot: ADMINISTRER
titre: Administrer des serveurs
niveau: 1
voir_aussi: [ANSIBLE, PLAYBOOK, CONFIGURATION]
docs:
  - titre: Documentation d'Ansible – Introduction
    url: https://docs.ansible.com/ansible/latest/getting_started/introduction.html
defis:
  - affirmation: "Administrer avec Ansible demande d'installer un programme sur chaque serveur."
    reponse: faux
    explication: "SSH suffit, sans agent."
    phrase: "Croire qu'il faut un agent sur chaque machine : Ansible passe par SSH."
  - affirmation: "Un playbook rejoué sur cent serveurs les règle tous de la même façon."
    reponse: vrai
    explication: "Même résultat partout."
    phrase: "Un playbook rejoué sur cent serveurs les règle tous de la même façon."
---

## Définition

**Administrer** des serveurs, c'est les installer, les configurer, les mettre à jour et les surveiller. À la main, on répète les mêmes commandes machine par machine. Avec Ansible, on écrit ces gestes **une fois** dans un playbook et on les rejoue partout.

## Analogie

Un jardinier qui arrose rangée par rangée, puis qui installe un arrosage automatique.

## En pratique

```bash
# Une commande d'administration lancée sur tout un groupe
ansible web -m ansible.builtin.ping
```

## Pièges courants

- Croire qu'il faut un agent sur chaque machine : Ansible passe par SSH.
- Mélanger gestes manuels et playbooks : les serveurs finissent par différer.

## À retenir

- Ansible automatise les gestes d'administration répétitifs.
- Un playbook rejoué sur cent serveurs les règle tous de la même façon.
