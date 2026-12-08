---
mot: ANSIBLE
titre: Ansible
niveau: 1
voir_aussi: [PLAYBOOK, MODULE, SSH, INVENTAIRE]
docs:
  - titre: Documentation d'Ansible – Pour commencer
    url: https://docs.ansible.com/ansible/latest/getting_started/index.html
defis:
  - affirmation: "Ansible demande d'installer un agent sur chaque machine gérée."
    reponse: faux
    explication: "Il n'a pas d'agent : il se connecte en SSH et lance ses modules à la volée."
    phrase: "Croire qu'il faut installer un agent sur chaque machine : Ansible n'a besoin que de SSH et de Python."
  - affirmation: "Ansible se connecte aux machines en SSH, depuis le poste de l'utilisateur."
    reponse: vrai
    explication: "Rien à installer sur la machine gérée, à part Python."
    phrase: "Sans agent : il se connecte en SSH."
---

## Définition

**Ansible** est un outil d'**automatisation** : on décrit dans des fichiers YAML ce qu'une machine doit devenir, et il s'en charge. Il est **sans agent** : il se connecte en SSH depuis ton poste.

## Analogie

Un contremaître qui passe voir chaque ouvrier avec la même liste de consignes : les ouvriers n'ont rien à installer.

## En pratique

```bash
ansible --version
ansible all -i inventaire.ini -m ping
```

## Pièges courants

- Croire qu'il faut installer un agent sur chaque machine : Ansible n'a besoin que de SSH et de Python.
- Le prendre pour un simple script : il décrit un état voulu et ne refait que ce qui manque.

## À retenir

- Sans agent : il se connecte en SSH.
- On décrit en YAML, il applique.
