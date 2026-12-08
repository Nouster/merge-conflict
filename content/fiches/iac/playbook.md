---
mot: PLAYBOOK
titre: Playbook
niveau: 1
voir_aussi: [TACHE, MODULE, INVENTAIRE, ANSIBLE]
docs:
  - titre: Documentation d'Ansible – Les playbooks
    url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html
defis:
  - affirmation: "Un playbook s'écrit en JSON."
    reponse: faux
    explication: "Il s'écrit en YAML."
    phrase: "Oublier que c'est du YAML : l'indentation compte, une espace de trop et le fichier ne se lit plus."
  - affirmation: "Un playbook contient un ou plusieurs plays, chacun visant un groupe de machines."
    reponse: vrai
    explication: "Un play associe des hôtes à une liste de tâches."
    phrase: "Un playbook contient un ou plusieurs plays ; un play cible un groupe de machines."
---

## Définition

Un **playbook** est un fichier **YAML** qui dit **quoi faire** et **sur quelles machines**. Il contient un ou plusieurs *plays*, chacun associant un groupe d'hôtes à une liste de tâches.

## Analogie

Le cahier de tactiques d'une équipe : il décrit les actions, et on le rejoue à chaque match.

## En pratique

```yaml
- name: Installer nginx
  hosts: web
  become: true
  tasks:
    - name: nginx est installé
      ansible.builtin.apt:
        name: nginx
        state: present
```

## Pièges courants

- Oublier que c'est du YAML : l'indentation compte, une espace de trop et le fichier ne se lit plus.
- Mettre tout dans un seul fichier géant : au-delà de quelques dizaines de lignes, on découpe en rôles.

## À retenir

- Un fichier YAML qui lie des machines à des tâches.
- Un playbook contient un ou plusieurs plays ; un play cible un groupe de machines.
